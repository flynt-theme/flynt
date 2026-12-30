// gen-palette generates palette.json from the canonical OKLCH mineral palette definition.
//
// Usage:
//
//	go run . --out ../../docs/palette.json
package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"math"
	"os"
)

// ── Source of truth ───────────────────────────────────────────────────────────

type hueAnchor struct {
	H    float64
	L400 float64
	C400 float64
	L600 float64
	C600 float64
}

var accentOrder = []string{
	"ember", "clay", "amber", "moss", "fern",
	"teal", "delft", "iris", "plum", "rose",
}

var anchors = map[string]hueAnchor{
	"ember": {H: 30, L400: 0.63, C400: 0.165, L600: 0.48, C600: 0.165},
	"clay":  {H: 50, L400: 0.68, C400: 0.125, L600: 0.51, C600: 0.125},
	"amber": {H: 77, L400: 0.73, C400: 0.130, L600: 0.52, C600: 0.115},
	"moss":  {H: 114, L400: 0.70, C400: 0.110, L600: 0.50, C600: 0.105},
	"fern":  {H: 152, L400: 0.68, C400: 0.100, L600: 0.49, C600: 0.100},
	"teal":  {H: 186, L400: 0.67, C400: 0.085, L600: 0.48, C600: 0.085},
	"delft": {H: 238, L400: 0.66, C400: 0.088, L600: 0.48, C600: 0.088},
	"iris":  {H: 286, L400: 0.66, C400: 0.102, L600: 0.48, C600: 0.105},
	"plum":  {H: 334, L400: 0.65, C400: 0.112, L600: 0.47, C600: 0.115},
	"rose":  {H: 4, L400: 0.64, C400: 0.132, L600: 0.48, C600: 0.135},
}

var shadeOrder = []string{
	"50", "100", "150", "200",
	"300", "400", "500", "600",
	"700", "800", "850", "900", "950",
}

var baseLightness = map[string]float64{
	"50": 0.95, "100": 0.90, "150": 0.85, "200": 0.80, "300": 0.74,
	"400": 0.67, "500": 0.58, "600": 0.49, "700": 0.41,
	"800": 0.34, "850": 0.29, "900": 0.25, "950": 0.20,
}

var chromaMult = map[string]float64{
	"50": 0.22, "100": 0.40, "150": 0.56, "200": 0.72, "300": 0.88,
	"400": 1.00, "500": 1.00, "600": 1.00, "700": 0.90,
	"800": 0.78, "850": 0.68, "900": 0.58, "950": 0.46,
}

var darkBase = []baseToken{
	{Token: "bg", Hex: "100E0C"},
	{Token: "bg-2", Hex: "1C1916"},
	{Token: "bg-3", Hex: "26231F"},
	{Token: "bg-4", Hex: "322F2B"},
	{Token: "bg-5", Hex: "403C38"},
	{Token: "tx-5", Hex: "6C6155"},
	{Token: "tx-4", Hex: "887768"},
	{Token: "tx-3", Hex: "A89A88"},
	{Token: "tx-2", Hex: "D8CEBC"},
	{Token: "tx", Hex: "F5EDD8"},
}

var lightBase = []baseToken{
	{Token: "bg", Hex: "FAF6E9"},
	{Token: "bg-2", Hex: "EFEAD9"},
	{Token: "bg-3", Hex: "E2DCCB"},
	{Token: "bg-4", Hex: "D2CCBC"},
	{Token: "bg-5", Hex: "BEB7A7"},
	{Token: "tx-5", Hex: "948877"},
	{Token: "tx-4", Hex: "7F705F"},
	{Token: "tx-3", Hex: "6A5C4C"},
	{Token: "tx-2", Hex: "3D3228"},
	{Token: "tx", Hex: "1A1512"},
}

// ── Output schema ─────────────────────────────────────────────────────────────

type baseToken struct {
	Token string `json:"token"`
	Hex   string `json:"hex"`
}

type accentToken struct {
	Token  string            `json:"token"`
	Hex    string            `json:"hex"`
	Shades map[string]string `json:"shades"`
}

type palette struct {
	Info   map[string]string            `json:"_info"`
	Shades map[string]map[string]string `json:"shades"`
	Dark   []json.RawMessage            `json:"dark"`
	Light  []json.RawMessage            `json:"light"`
}

// ── OKLCH → sRGB hex ──────────────────────────────────────────────────────────

func linearToSRGB(c float64) float64 {
	if c < 0 {
		c = 0
	} else if c > 1 {
		c = 1
	}
	if c <= 0.0031308 {
		return 12.92 * c
	}
	return 1.055*math.Pow(c, 1.0/2.4) - 0.055
}

func oklchToHex(lVal, cTarget, hDeg float64) string {
	rad := hDeg * math.Pi / 180.0
	for c := cTarget; c > 0.01; c -= 0.002 {
		a := c * math.Cos(rad)
		b := c * math.Sin(rad)
		l_ := lVal + 0.3963377774*a + 0.2158037573*b
		m_ := lVal - 0.1055613458*a - 0.0638541728*b
		s_ := lVal - 0.0894841775*a - 1.2914855480*b
		l := l_ * l_ * l_
		m := m_ * m_ * m_
		s := s_ * s_ * s_
		r := +4.0767416621*l - 3.3077115913*m + 0.2309699292*s
		g := -1.2684380046*l + 2.6097574011*m - 0.3413193965*s
		bl := -0.0041960863*l - 0.7034186147*m + 1.7076147010*s
		if r >= 0 && r <= 1 && g >= 0 && g <= 1 && bl >= 0 && bl <= 1 {
			return fmt.Sprintf("%02X%02X%02X",
				int(math.Round(linearToSRGB(r)*255)),
				int(math.Round(linearToSRGB(g)*255)),
				int(math.Round(linearToSRGB(bl)*255)),
			)
		}
	}
	return "808080"
}

func shadeLightness(a hueAnchor, idx int, sh string) float64 {
	d400 := a.L400 - baseLightness["400"]
	d600 := a.L600 - baseLightness["600"]
	var off float64
	switch {
	case idx <= 5:
		off = d400 * (float64(idx) / 5.0)
	case idx == 6:
		off = (d400 + d600) / 2.0
	default:
		off = d600 * (float64(12-idx) / 5.0)
	}
	return baseLightness[sh] + off
}

// ── Main ──────────────────────────────────────────────────────────────────────

func main() {
	outPath := flag.String("out", "../../docs/palette.json", "output path for palette.json")
	flag.Parse()

	allShades := make(map[string]map[string]string, len(accentOrder))
	for _, name := range accentOrder {
		a := anchors[name]
		row := make(map[string]string, len(shadeOrder))
		for idx, sh := range shadeOrder {
			lVal := shadeLightness(a, idx, sh)
			baseC := a.C600
			if idx <= 5 {
				baseC = a.C400
			}
			row[sh] = "#" + oklchToHex(lVal, baseC*chromaMult[sh], a.H)
		}
		allShades[name] = row
	}

	buildVariant := func(base []baseToken, primaryShade string) []json.RawMessage {
		tokens := make([]json.RawMessage, 0, len(base)+len(accentOrder))
		for _, t := range base {
			b, _ := json.Marshal(t)
			tokens = append(tokens, b)
		}
		for _, name := range accentOrder {
			t := accentToken{
				Token:  name,
				Hex:    allShades[name][primaryShade][1:],
				Shades: allShades[name],
			}
			b, _ := json.Marshal(t)
			tokens = append(tokens, b)
		}
		return tokens
	}

	p := palette{
		Info: map[string]string{
			"name":        "Flynt",
			"description": "Warm tones. Zero visual noise.",
			"version":     "2.0.0",
		},
		Shades: allShades,
		Dark:   buildVariant(darkBase, "400"),
		Light:  buildVariant(lightBase, "600"),
	}

	out, err := os.Create(*outPath)
	if err != nil {
		fmt.Fprintln(os.Stderr, "error:", err)
		os.Exit(1)
	}
	defer out.Close()

	enc := json.NewEncoder(out)
	enc.SetIndent("", "\t")
	if err := enc.Encode(p); err != nil {
		fmt.Fprintln(os.Stderr, "error:", err)
		os.Exit(1)
	}
	fmt.Println("wrote", *outPath)
}
