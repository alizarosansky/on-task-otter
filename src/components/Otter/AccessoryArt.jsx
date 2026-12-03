// The otter's hats and glasses, drawn in the otter's own 220 × 220 drawing
// space so each piece sits on its head. The shop icons reuse the same drawing,
// cropped to the box listed next to it.

const ink = "#5a3d2b";
const outline = { stroke: ink, strokeWidth: 3.5, strokeLinejoin: "round", strokeLinecap: "round" };
const shade = { fill: ink, opacity: 0.15, stroke: "none" };
const shine = { fill: "none", stroke: "#fffaf0", strokeWidth: 2.5, strokeLinecap: "round", opacity: 0.75 };

// A five-pointed star as polygon points, used for the star glasses.
const starPoints = (cx, cy, outer, inner) =>
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const angle = Math.PI / 5 * i - Math.PI / 2;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");

// A heart about 32 wide, centred on (x, y).
const heartPath = (x, y) =>
  `M${x} ${y + 12} C${x - 8} ${y + 6} ${x - 16} ${y} ${x - 16} ${y - 7} C${x - 16} ${y - 13} ${x - 11} ${y - 16} ${x - 7} ${y - 16} C${x - 3} ${y - 16} ${x - 1} ${y - 13} ${x} ${y - 11} C${x + 1} ${y - 13} ${x + 3} ${y - 16} ${x + 7} ${y - 16} C${x + 11} ${y - 16} ${x + 16} ${y - 13} ${x + 16} ${y - 7} C${x + 16} ${y} ${x + 8} ${y + 6} ${x} ${y + 12}Z`;

// The arms of every pair of glasses run from the lenses back to the ears.
const glassesArms = (left, right) => (
  <path {...outline} fill="none" strokeWidth="5" d={`M${left} 88 L58 85 M${right} 86 L164 82`} />
);

export const accessoryArt = {
  "party-hat": {
    box: "75 -16 73 69",
    art: (
      <g {...outline}>
        <path fill="#a98ad0" d="M80 44 L112 -4 L143 48 C122 42 101 41 80 44Z" />
        <path {...shade} d="M112 -4 L143 48 C137 46 131 45 125 44Z" />
        <path fill="none" stroke="#e8b44f" strokeWidth="5" d="M94 24 C106 21 120 23 129 28 M86 36 C104 32 124 34 138 39" />
        <circle fill="#d9785a" strokeWidth="3" cx="112" cy="-4" r="7" />
        <circle fill="#fffaf0" stroke="none" cx="106" cy="12" r="3" />
      </g>
    ),
  },
  beanie: {
    box: "49 -13 121 80",
    art: (
      <g {...outline}>
        <path fill="#d9785a" d="M64 50 C60 20 84 4 110 4 C136 4 160 20 156 50Z" />
        <path {...shade} d="M132 8 C150 17 160 32 156 50 L143 50 C145 33 141 18 132 8Z" />
        <path fill="#b9583f" d="M58 46 C92 37 128 37 162 46 C165 47 166 49 165 52 L164 58 C163 61 161 62 158 61 C126 53 94 53 62 61 C59 62 57 61 56 58 L55 52 C54 49 55 47 58 46Z" />
        <path fill="none" stroke={ink} strokeWidth="3.5" opacity=".35" d="M80 43 V54 M100 40 V51 M120 40 V51 M140 43 V54" />
        <circle fill="#fffaf0" cx="110" cy="2" r="10" />
      </g>
    ),
  },
  "graduation-cap": {
    box: "45 7 130 76",
    art: (
      <g {...outline}>
        <path fill="#2f3a45" d="M76 34 L76 52 C95 58 125 58 144 52 L144 34Z" />
        <path fill="#4a5a78" d="M50 31 L110 12 L170 31 L110 50Z" />
        <path fill="#fffaf0" stroke="none" opacity=".2" d="M60 31 L110 15 L118 17 L68 33Z" />
        <path fill="none" stroke="#e8b44f" strokeWidth="4" d="M110 31 L152 37 C155 42 156 48 156 55" />
        <path fill="#e8b44f" strokeWidth="3" d="M152 61 H160 L164 78 C160 80 152 80 148 78Z" />
        <path fill="none" strokeWidth="2.5" opacity=".35" d="M153 65 L151.5 76 M159 65 L160.5 76" />
        <circle fill="#e8b44f" strokeWidth="3" cx="156" cy="58" r="4" />
        <circle fill="#e8b44f" strokeWidth="3" cx="110" cy="31" r="4.5" />
      </g>
    ),
  },
  crown: {
    box: "58 -4 103 59",
    art: (
      <g {...outline}>
        <path fill="#e8b44f" d="M74 50 L69 18 L91 33 L110 9 L129 33 L151 18 L146 50 C122 46 98 46 74 50Z" />
        <path {...shade} d="M129 33 L151 18 L146 50 C140 49 134 48 129 48Z" />
        <circle fill="#e8b44f" strokeWidth="3" cx="69" cy="16" r="5.5" />
        <circle fill="#e8b44f" strokeWidth="3" cx="110" cy="7" r="5.5" />
        <circle fill="#e8b44f" strokeWidth="3" cx="151" cy="16" r="5.5" />
        <circle fill="#d9785a" strokeWidth="3" cx="110" cy="38" r="7" />
        <circle fill="#5d84b8" strokeWidth="3" cx="87" cy="41" r="4.5" />
        <circle fill="#5d84b8" strokeWidth="3" cx="133" cy="41" r="4.5" />
        <path {...shine} d="M107 34 C108 33 109 32 111 32" />
      </g>
    ),
  },
  "round-glasses": {
    box: "53 70 116 40",
    art: (
      <g {...outline}>
        {glassesArms(72, 150)}
        <path fill="none" strokeWidth="5" d="M100 89 C105 84 117 83 122 87" />
        <circle fill="#fffaf0" fillOpacity=".45" strokeWidth="8.5" cx="86" cy="91" r="14" />
        <circle fill="#fffaf0" fillOpacity=".45" strokeWidth="8.5" cx="136" cy="89" r="14" />
        <circle fill="none" stroke="#c98b45" strokeWidth="3.5" cx="86" cy="91" r="14" />
        <circle fill="none" stroke="#c98b45" strokeWidth="3.5" cx="136" cy="89" r="14" />
        <path {...shine} strokeWidth="3" d="M78 86 C79 83 81 81 84 80 M128 84 C129 81 131 79 134 78" />
      </g>
    ),
  },
  "lab-goggles": {
    box: "45 64 130 49",
    art: (
      <g {...outline}>
        <path fill="none" strokeWidth="11" d="M50 95 L68 92 M152 88 L170 85" />
        <path fill="none" stroke="#e8b44f" strokeWidth="5" d="M50 95 L68 92 M152 88 L170 85" />
        <path fill="#5a78b0" d="M66 84 C66 74 74 71 86 71 L134 69 C146 69 154 73 154 83 V96 C154 104 148 107 140 107 H126 C120 107 117 100 110 100 C103 100 100 108 94 108 H80 C72 108 66 104 66 96Z" />
        <rect fill="#eef8f9" fillOpacity=".75" strokeWidth="3" x="73" y="78" width="27" height="24" rx="8" />
        <rect fill="#eef8f9" fillOpacity=".75" strokeWidth="3" x="120" y="76" width="27" height="24" rx="8" />
        <path {...shine} strokeWidth="3.5" d="M79 84 L84 92 M126 82 L131 90" />
      </g>
    ),
  },
  "heart-glasses": {
    box: "53 70 116 40",
    art: (
      <g {...outline}>
        {glassesArms(70, 152)}
        <path fill="none" strokeWidth="5" d="M102 86 C107 82 115 82 120 84" />
        <path fill="#e8667f" fillOpacity=".75" strokeWidth="4.5" d={heartPath(86, 93)} />
        <path fill="#e8667f" fillOpacity=".75" strokeWidth="4.5" d={heartPath(136, 91)} />
        <path {...shine} strokeWidth="3.5" d="M75 85 C76 82 78 80 81 80 M125 83 C126 80 128 78 131 78" />
      </g>
    ),
  },
  "star-glasses": {
    box: "53 65 116 49",
    art: (
      <g {...outline}>
        {glassesArms(72, 150)}
        <path fill="none" strokeWidth="5" d="M102 88 C107 84 115 84 120 86" />
        <polygon fill="#e8b44f" fillOpacity=".8" strokeWidth="4.5" points={starPoints(87, 92, 20, 10.5)} />
        <polygon fill="#e8b44f" fillOpacity=".8" strokeWidth="4.5" points={starPoints(135, 90, 20, 10.5)} />
        <path {...shine} strokeWidth="3" d="M80 90 L84 86 M128 88 L132 84" />
      </g>
    ),
  },
  "hero-mask": {
    box: "52 68 118 42",
    art: (
      <g {...outline}>
        <path fill="#c94b42" d="M58 84 C72 72 95 74 110 83 C125 74 148 72 162 84 C159 98 148 106 135 104 C124 102 117 95 110 95 C103 95 96 102 85 104 C72 106 61 98 58 84Z" />
        <ellipse fill="#fffaf0" cx="86" cy="90" rx="10" ry="7.5" />
        <ellipse fill="#fffaf0" cx="136" cy="89" rx="10" ry="7.5" />
        <circle fill="#2e211b" cx="86" cy="90" r="4.5" />
        <circle fill="#2e211b" cx="136" cy="89" r="4.5" />
        <circle fill="#fffaf0" stroke="none" cx="84" cy="88" r="1.8" />
        <circle fill="#fffaf0" stroke="none" cx="134" cy="87" r="1.8" />
      </g>
    ),
  },
  "wizard-hat": {
    box: "42 -28 136 86",
    art: (
      <g {...outline}>
        <ellipse fill="#5a4980" cx="110" cy="48" rx="64" ry="13" />
        <path fill="#6d5998" d="M70 46 L104 -18 C108 -24 117 -22 121 -14 L150 46 C128 53 92 53 70 46Z" />
        <path {...shade} d="M114 -18 L150 46 C140 49 130 50 122 50Z" />
        <path fill="#e8b44f" d="M72 41 C95 48 125 48 148 41 L151 47 C126 55 94 55 69 47Z" />
        <polygon fill="#ffe7a3" stroke="none" points={starPoints(102, 16, 7, 3.2)} />
        <polygon fill="#ffe7a3" stroke="none" points={starPoints(124, 28, 5.5, 2.5)} />
        <circle fill="#ffe7a3" stroke="none" cx="114" cy="4" r="2.5" />
      </g>
    ),
  },
  "space-helmet": {
    box: "36 16 148 126",
    art: (
      <g {...outline}>
        <circle fill="#d7eef5" fillOpacity=".35" stroke="#eef3f5" strokeWidth="7" cx="110" cy="82" r="65" />
        <circle fill="none" stroke={ink} strokeWidth="3.5" cx="110" cy="82" r="68" />
        <circle fill="none" stroke={ink} strokeWidth="2.5" cx="110" cy="82" r="61" />
        <path fill="none" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" opacity=".7" d="M68 48 C78 36 92 30 108 29" />
        <path fill="#e38654" d="M62 130 C88 140 132 140 158 130 C161 136 156 143 148 145 C124 151 96 151 72 145 C64 143 59 136 62 130Z" />
      </g>
    ),
  },
  "rain-hat": {
    box: "42 2 136 58",
    art: (
      <g {...outline}>
        <path fill="#e8b44f" d="M48 47 C74 34 146 34 172 47 C175 51 170 57 160 56 C132 51 88 51 60 56 C50 57 45 51 48 47Z" />
        <path fill="#f0c259" d="M68 44 C68 18 86 6 110 6 C134 6 152 18 152 44Z" />
        <path {...shade} d="M126 10 C142 17 152 29 152 44 L138 44 C138 29 134 18 126 10Z" />
        <path fill="none" stroke={ink} strokeWidth="2.5" opacity=".4" d="M110 7 V42" />
      </g>
    ),
  },
  kippah: {
    box: "68 12 84 36",
    art: (
      <g {...outline}>
        <path fill="#4a74a8" d="M74 38 C76 20 92 14 110 14 C128 14 144 20 146 38 C126 43 94 43 74 38Z" />
        <path fill="none" stroke="#e8b44f" strokeWidth="3" strokeDasharray="5 4" d="M78 34 C96 38 124 38 142 34" />
        <polygon fill="#e8b44f" stroke="none" points={starPoints(110, 24, 5.5, 2.6)} />
      </g>
    ),
  },
  "superhero-cape": {
    box: "44 128 132 72",
    art: (
      <g {...outline}>
        <path fill="#c94b42" d="M66 135 C52 148 47 170 49 190 C60 194 74 195 86 193 L86 144Z" />
        <path fill="#c94b42" d="M154 135 C168 148 173 170 171 190 C160 194 146 195 134 193 L134 144Z" />
        <path fill="#4a74a8" d="M68 138 C86 146 134 146 152 138 C158 154 159 175 154 188 C134 196 86 196 66 188 C61 175 62 154 68 138Z" />
        <path fill="#c94b42" d="M70 135 C90 146 130 146 150 135 C146 146 130 151 110 151 C90 151 74 146 70 135Z" />
        <circle fill="#e8b44f" cx="110" cy="147" r="6" />
        <polygon fill="#e8b44f" strokeWidth="2.5" points={starPoints(110, 169, 13, 6)} />
      </g>
    ),
  },
  "astronaut-suit": {
    box: "54 132 112 68",
    art: (
      <g {...outline}>
        <path fill="#f5f1e6" d="M64 138 C86 146 134 146 156 138 C163 154 164 176 158 189 C136 198 84 198 62 189 C56 176 57 154 64 138Z" />
        <path fill="#e38654" d="M64 177 C86 184 134 184 156 177 L154 185 C132 192 88 192 66 185Z" />
        <rect fill="#cfd8dc" x="93" y="152" width="34" height="22" rx="6" />
        <circle fill="#d9785a" strokeWidth="2" cx="103" cy="161" r="3.5" />
        <circle fill="#6fa7a0" strokeWidth="2" cx="117" cy="161" r="3.5" />
        <path fill="none" stroke="#5a3d2b" strokeWidth="2.5" d="M99 169 H121" />
      </g>
    ),
  },
  "wizard-robe": {
    box: "52 132 116 68",
    art: (
      <g {...outline}>
        <path fill="#6d5998" d="M62 138 C84 146 136 146 158 138 C165 155 166 178 160 191 C136 199 84 199 60 191 C54 178 55 155 62 138Z" />
        <path fill="#e8b44f" d="M104 143 H116 V195 H104Z" />
        <polygon fill="#ffe7a3" stroke="none" points={starPoints(84, 166, 7, 3.2)} />
        <polygon fill="#ffe7a3" stroke="none" points={starPoints(136, 166, 7, 3.2)} />
        <circle fill="#ffe7a3" stroke="none" cx="84" cy="182" r="3" />
        <circle fill="#ffe7a3" stroke="none" cx="136" cy="182" r="3" />
      </g>
    ),
  },
  raincoat: {
    box: "54 132 112 68",
    art: (
      <g {...outline}>
        <path fill="#f0c259" d="M63 138 C86 146 134 146 157 138 C164 155 164 177 158 190 C136 198 84 198 62 190 C56 177 56 155 63 138Z" />
        <path fill="#d9a13b" d="M74 138 L96 152 L110 144 L124 152 L146 138 C126 144 94 144 74 138Z" />
        <path fill="none" stroke={ink} strokeWidth="3" d="M110 145 V194" />
        <circle fill="#5a3d2b" stroke="none" cx="118" cy="158" r="3.5" />
        <circle fill="#5a3d2b" stroke="none" cx="118" cy="172" r="3.5" />
        <circle fill="#5a3d2b" stroke="none" cx="118" cy="185" r="3.5" />
      </g>
    ),
  },
  "magic-wand": {
    box: "152 94 58 78",
    art: (
      <g {...outline}>
        <path fill="none" stroke="#8b5e3c" strokeWidth="6" d="M162 162 L188 122" />
        <path fill="none" stroke={ink} strokeWidth="2.5" d="M162 162 L188 122" />
        <polygon fill="#ffe7a3" strokeWidth="3" points={starPoints(190, 118, 16, 7.5)} />
        <circle fill="#fffaf0" stroke="none" cx="174" cy="106" r="2.5" />
        <circle fill="#ffe7a3" stroke="none" cx="204" cy="105" r="2.5" />
      </g>
    ),
  },
  "star-shield": {
    box: "150 118 58 60",
    art: (
      <g {...outline}>
        <circle fill="#c94b42" cx="179" cy="148" r="24" />
        <circle fill="#fffaf0" cx="179" cy="148" r="17" />
        <circle fill="#4a74a8" cx="179" cy="148" r="11" />
        <polygon fill="#e8b44f" stroke="none" points={starPoints(179, 148, 8.5, 4)} />
      </g>
    ),
  },
  umbrella: {
    box: "144 82 72 94",
    art: (
      <g {...outline}>
        <path fill="none" stroke="#7a5438" strokeWidth="4.5" d="M179 112 V164 C179 170 171 171 170 165" />
        <path fill="#6fa7a0" d="M148 118 C150 95 166 86 179 86 C192 86 208 95 210 118 C201 113 192 114 185 118 C181 114 177 114 173 118 C166 114 157 113 148 118Z" />
        <path fill="#e8b44f" d="M168 116 C170 98 175 88 179 86 C183 88 188 98 190 116 C184 114 174 114 168 116Z" />
      </g>
    ),
  },
  "mini-rocket": {
    box: "154 96 52 72",
    art: (
      <g {...outline}>
        <path fill="#e38654" d="M170 156 C174 166 184 166 188 156Z" />
        <path fill="#c94b42" d="M164 146 L158 158 L170 154Z M194 146 L200 158 L188 154Z" />
        <path fill="#f5f1e6" d="M179 102 C191 114 195 132 192 154 H166 C163 132 167 114 179 102Z" />
        <path fill="#c94b42" d="M179 102 C185 108 188 114 190 120 H168 C170 114 173 108 179 102Z" />
        <circle fill="#88bbd5" cx="179" cy="134" r="7" />
      </g>
    ),
  },
  dreidel: {
    box: "154 114 50 62",
    art: (
      <g {...outline}>
        <rect fill="#4a74a8" x="175" y="118" width="8" height="14" rx="3" />
        <rect fill="#4a74a8" x="163" y="131" width="32" height="27" rx="5" />
        <path fill="#385b87" d="M165 158 H193 L179 172Z" />
        <path fill="none" stroke="#e8b44f" strokeWidth="3.5" d="M174 139 H184 V149 H173" />
      </g>
    ),
  },
  matzah: {
    box: "154 118 52 52",
    art: (
      <g {...outline}>
        <rect fill="#ead2a4" x="159" y="124" width="42" height="40" rx="5" transform="rotate(-6 180 144)" />
        <path fill="none" stroke="#b98a52" strokeWidth="2.5" strokeDasharray="3 5" d="M165 133 H195 M165 143 H195 M165 153 H195" />
        <ellipse fill="#c99357" stroke="none" opacity=".55" cx="173" cy="138" rx="4" ry="2.5" />
        <ellipse fill="#c99357" stroke="none" opacity=".55" cx="187" cy="149" rx="4.5" ry="2.5" />
      </g>
    ),
  },
  "lulav-etrog": {
    box: "150 90 60 84",
    art: (
      <g {...outline}>
        <path fill="#7fae6e" d="M179 96 C185 112 187 136 184 164 H174 C171 136 173 112 179 96Z" />
        <path fill="#5b8c5a" d="M174 132 C164 126 158 116 158 108 C165 112 172 120 176 130Z" />
        <path fill="#5b8c5a" d="M184 132 C194 126 200 116 200 108 C193 112 186 120 182 130Z" />
        <ellipse fill="#e8c34f" cx="192" cy="156" rx="10" ry="13" transform="rotate(14 192 156)" />
        <circle fill="#d9a13b" stroke="none" cx="195" cy="144" r="3" />
      </g>
    ),
  },
  "kiddush-cup": {
    box: "156 112 46 62",
    art: (
      <g {...outline}>
        <path fill="#cbd4d8" d="M164 120 H194 L190 144 C188 150 170 150 168 144Z" />
        <path fill="#8b3b4e" stroke="none" d="M167 124 H191 L189 131 H169Z" />
        <path fill="#cbd4d8" d="M175 148 H183 V164 H175Z" />
        <ellipse fill="#cbd4d8" cx="179" cy="166" rx="12" ry="4.5" />
      </g>
    ),
  },
  grogger: {
    box: "150 110 58 64",
    art: (
      <g {...outline}>
        <path fill="#d9a066" d="M174 144 H184 V168 C184 171 174 171 174 168Z" />
        <rect fill="#d9785a" x="158" y="118" width="42" height="26" rx="6" transform="rotate(-12 179 131)" />
        <circle fill="#e8b44f" cx="179" cy="131" r="6" />
        <path fill="none" stroke="#e8b44f" strokeWidth="3" d="M160 112 L166 116 M198 110 L194 116" />
      </g>
    ),
  },
  shofar: {
    box: "150 108 60 62",
    art: (
      <g {...outline}>
        <path fill="#d3a066" d="M162 156 C174 152 184 142 186 120 L204 114 C202 146 188 164 164 164 Z" />
        <ellipse fill="#8b5e3c" cx="195" cy="117" rx="9" ry="5" transform="rotate(-16 195 117)" />
        <path fill="none" stroke="#a86f45" strokeWidth="2.5" d="M176 151 L182 156 M183 141 L191 146" />
      </g>
    ),
  },
  "chef-hat": {
    box: "54 -18 112 72",
    art: (
      <g {...outline}>
        <path fill="#fffaf0" d="M72 34 C56 26 56 4 74 0 C80 -14 102 -16 110 -8 C118 -16 140 -14 146 0 C164 4 164 26 148 34 Z" />
        <path fill="#f2eadc" d="M74 32 H146 V48 C126 53 94 53 74 48 Z" />
        <path fill="none" stroke={ink} strokeWidth="2.5" opacity=".3" d="M92 34 V47 M110 34 V49 M128 34 V47" />
      </g>
    ),
  },
  "flower-crown": {
    box: "52 10 116 42",
    art: (
      <g {...outline}>
        <path fill="none" stroke="#5b8c5a" strokeWidth="7" d="M62 42 C88 26 132 26 158 42" />
        <circle fill="#fffaf0" cx="72" cy="36" r="10" />
        <circle fill="#e8b44f" strokeWidth="2.5" cx="72" cy="36" r="4.5" />
        <circle fill="#e88aa0" cx="96" cy="28" r="11" />
        <circle fill="#ffe7a3" strokeWidth="2.5" cx="96" cy="28" r="4.5" />
        <circle fill="#a98ad0" cx="124" cy="28" r="11" />
        <circle fill="#ffe7a3" strokeWidth="2.5" cx="124" cy="28" r="4.5" />
        <circle fill="#fffaf0" cx="148" cy="36" r="10" />
        <circle fill="#e8b44f" strokeWidth="2.5" cx="148" cy="36" r="4.5" />
      </g>
    ),
  },
  "ninja-headband": {
    box: "42 28 156 54",
    art: (
      <g {...outline}>
        <path fill="#c94b42" d="M164 44 L192 52 L186 64 L162 52 Z M164 48 L188 74 L177 80 L158 55 Z" />
        <path fill="#c94b42" d="M52 46 C86 35 134 35 168 46 L166 59 C134 50 86 50 54 59 Z" />
        <rect fill="#cfd8dc" x="92" y="38" width="36" height="16" rx="5" />
        <circle fill="#5a3d2b" stroke="none" cx="98" cy="46" r="2" />
        <circle fill="#5a3d2b" stroke="none" cx="122" cy="46" r="2" />
      </g>
    ),
  },
  "dino-hood": {
    box: "44 -14 132 76",
    art: (
      <g {...outline}>
        <path fill="#e8b44f" d="M84 12 L74 -4 L96 4 Z M110 4 L110 -12 L122 4 Z M136 12 L146 -4 L124 4 Z" />
        <path fill="#6fa368" d="M56 52 C56 18 80 2 110 2 C140 2 164 18 164 52 C142 42 78 42 56 52 Z" />
        <path fill="#fffaf0" d="M64 48 L72 57 L80 46 L88 55 L96 45 M156 48 L148 57 L140 46 L132 55 L124 45" />
        <circle fill="#4f7c4a" stroke="none" cx="84" cy="24" r="5" />
        <circle fill="#4f7c4a" stroke="none" cx="136" cy="22" r="4" />
      </g>
    ),
  },
  "detective-hat": {
    box: "46 4 128 52",
    art: (
      <g {...outline}>
        <path fill="#b89872" d="M50 46 C76 34 144 34 170 46 C164 53 148 54 132 50 C118 47 102 47 88 50 C72 54 56 53 50 46 Z" />
        <path fill="#c9ab84" d="M68 44 C68 18 88 8 110 8 C132 8 152 18 152 44 Z" />
        <path fill="none" stroke="#8b6b49" strokeWidth="2.5" opacity=".55" d="M88 12 V41 M110 8 V40 M132 12 V41 M74 28 H146" />
        <circle fill="#8b6b49" cx="110" cy="10" r="5" />
      </g>
    ),
  },
  "pirate-hat": {
    box: "38 -8 144 64",
    art: (
      <g {...outline}>
        <path fill="#38404a" d="M44 46 C44 24 68 8 110 -2 C152 8 176 24 176 46 C148 38 72 38 44 46 Z" />
        <path fill="none" stroke="#e8b44f" strokeWidth="4" d="M48 44 C78 36 142 36 172 44" />
        <polygon fill="#e8b44f" strokeWidth="2.5" points={starPoints(110, 22, 11, 5)} />
      </g>
    ),
  },
  headphones: {
    box: "30 4 160 98",
    art: (
      <g {...outline}>
        <path fill="none" stroke="#4a74a8" strokeWidth="10" d="M44 74 C44 22 72 10 110 10 C148 10 176 22 176 74" />
        <path fill="none" stroke={ink} strokeWidth="3.5" d="M44 74 C44 22 72 10 110 10 C148 10 176 22 176 74" />
        <rect fill="#e8b44f" x="34" y="60" width="20" height="36" rx="9" />
        <rect fill="#e8b44f" x="166" y="60" width="20" height="36" rx="9" />
        <rect fill="#4a74a8" x="38" y="66" width="12" height="24" rx="5" />
        <rect fill="#4a74a8" x="170" y="66" width="12" height="24" rx="5" />
      </g>
    ),
  },
  "unicorn-horn": {
    box: "54 -28 112 78",
    art: (
      <g {...outline}>
        <path fill="#fffaf0" d="M62 42 L70 10 L90 34 Z M158 42 L150 10 L130 34 Z" />
        <path fill="#f2a7b8" stroke="none" d="M68 38 L73 19 L84 34 Z M152 38 L147 19 L136 34 Z" />
        <path fill="#f5cf6e" d="M97 38 L110 -24 L123 38 Z" />
        <path fill="none" stroke="#d99a2b" strokeWidth="3" d="M101 24 L120 18 M104 8 L117 4" />
        <circle fill="#a98ad0" cx="92" cy="38" r="8" />
        <circle fill="#7cc6d4" cx="110" cy="36" r="9" />
        <circle fill="#f2a7b8" cx="128" cy="38" r="8" />
      </g>
    ),
  },
  "pirate-patch": {
    box: "54 62 114 48",
    art: (
      <g {...outline}>
        <path fill="none" stroke="#2f353b" strokeWidth="4.5" d="M58 68 L162 92" />
        <path fill="#2f353b" d="M72 78 H102 V93 C102 104 72 104 72 93 Z" />
        <path {...shine} strokeWidth="2.5" d="M78 84 L84 84" />
      </g>
    ),
  },
  monocle: {
    box: "114 70 60 72",
    art: (
      <g {...outline}>
        <path fill="none" stroke="#d8a84a" strokeWidth="3" strokeDasharray="4 4" d="M150 96 C158 110 156 126 148 138" />
        <circle fill="#fffaf0" fillOpacity=".4" stroke="#d8a84a" strokeWidth="5.5" cx="136" cy="89" r="15" />
        <circle fill="none" stroke={ink} strokeWidth="2.5" cx="136" cy="89" r="17" />
        <path {...shine} strokeWidth="3" d="M128 84 C129 81 131 79 134 78" />
      </g>
    ),
  },
  "pixel-shades": {
    box: "52 72 118 36",
    art: (
      <g {...outline}>
        {glassesArms(64, 156)}
        <path fill="#24292e" d="M62 78 H158 V86 H152 V98 H120 V86 H100 V98 H68 V86 H62 Z" />
        <rect fill="#fffaf0" stroke="none" x="74" y="82" width="6" height="6" />
        <rect fill="#fffaf0" stroke="none" x="80" y="88" width="6" height="6" />
        <rect fill="#fffaf0" stroke="none" x="126" y="82" width="6" height="6" />
        <rect fill="#fffaf0" stroke="none" x="132" y="88" width="6" height="6" />
      </g>
    ),
  },
  "chef-apron": {
    box: "58 134 104 66",
    art: (
      <g {...outline}>
        <path fill="#fffaf0" d="M74 142 H146 L154 192 C132 198 88 198 66 192 Z" />
        <rect fill="#f2eadc" x="88" y="164" width="44" height="22" rx="6" />
        <path fill="#d9a066" d="M118 150 L124 166 H116 L112 152 Z" />
        <ellipse fill="#d9a066" cx="115" cy="148" rx="6" ry="8" transform="rotate(-15 115 148)" />
      </g>
    ),
  },
  "sports-jersey": {
    box: "54 134 112 66",
    art: (
      <g {...outline}>
        <path fill="#4b8b82" d="M64 138 C86 146 134 146 156 138 C163 155 163 177 157 190 C135 198 85 198 63 190 C57 177 57 155 64 138Z" />
        <path fill="none" stroke="#e8b44f" strokeWidth="5" d="M88 143 C96 153 124 153 132 143" />
        <path fill="#e8b44f" stroke="none" d="M106 156 H116 V185 H106 V164 L100 168 L97 161 Z" />
      </g>
    ),
  },
  "bee-costume": {
    box: "38 128 144 72",
    art: (
      <g {...outline}>
        <ellipse fill="#e6f4f7" fillOpacity=".8" cx="54" cy="154" rx="16" ry="11" transform="rotate(-22 54 154)" />
        <ellipse fill="#e6f4f7" fillOpacity=".8" cx="166" cy="154" rx="16" ry="11" transform="rotate(22 166 154)" />
        <path fill="#f5cf6e" d="M64 138 C86 146 134 146 156 138 C163 155 163 177 157 190 C135 198 85 198 63 190 C57 177 57 155 64 138Z" />
        <path fill="#4a372a" d="M61 155 C86 161 134 161 159 155 L160 166 C134 172 86 172 60 166 Z" />
        <path fill="#4a372a" d="M61 176 C86 182 134 182 159 176 L157 186 C134 192 86 192 63 186 Z" />
      </g>
    ),
  },
  "rainbow-sweater": {
    box: "54 134 112 66",
    art: (
      <g {...outline}>
        <path fill="#d9785a" d="M64 138 C86 146 134 146 156 138 L160 152 C134 158 86 158 60 152 Z" />
        <path fill="#e8b44f" d="M60 152 C86 158 134 158 160 152 L162 165 C134 171 86 171 58 165 Z" />
        <path fill="#7fae6e" d="M58 165 C86 171 134 171 162 165 L160 178 C134 184 86 184 60 178 Z" />
        <path fill="#6fa7c4" d="M60 178 C86 184 134 184 160 178 L157 190 C135 198 85 198 63 190 Z" />
        <path fill="#fffaf0" d="M94 174 C88 174 86 166 93 164 C95 157 106 156 110 162 C116 157 126 160 126 166 C132 167 132 174 125 174 Z" />
      </g>
    ),
  },
  "detective-coat": {
    box: "54 134 112 66",
    art: (
      <g {...outline}>
        <path fill="#c9ab84" d="M63 138 C86 146 134 146 157 138 C164 155 164 177 158 190 C136 198 84 198 62 190 C56 177 56 155 63 138Z" />
        <path fill="#b09068" d="M72 139 L98 158 L110 148 L122 158 L148 139 C126 144 94 144 72 139Z" />
        <path fill="#a3825a" d="M60 173 C86 179 134 179 160 173 L159 181 C134 187 86 187 61 181Z" />
        <rect fill="#d8a84a" x="103" y="172" width="14" height="10" rx="2" />
      </g>
    ),
  },
  "dino-onesie": {
    box: "52 134 116 66",
    art: (
      <g {...outline}>
        <path fill="#6fa368" d="M62 138 C86 146 134 146 158 138 C165 155 165 177 159 190 C136 198 84 198 61 190 C55 177 55 155 62 138Z" />
        <ellipse fill="#e6e0b8" cx="110" cy="171" rx="26" ry="20" />
        <path fill="none" stroke="#b8b080" strokeWidth="3" d="M88 164 H132 M86 174 H134 M92 184 H128" />
        <circle fill="#4f7c4a" stroke="none" cx="74" cy="162" r="4.5" />
        <circle fill="#4f7c4a" stroke="none" cx="146" cy="166" r="4.5" />
      </g>
    ),
  },
  "varsity-jacket": {
    box: "52 134 116 66",
    art: (
      <g {...outline}>
        <path fill="#c94b42" d="M62 138 C86 146 134 146 158 138 C165 155 165 177 159 190 C136 198 84 198 61 190 C55 177 55 155 62 138Z" />
        <path fill="#fbf1dc" d="M62 138 L78 144 L76 191 L61 190 C55 177 55 155 62 138Z M158 138 L142 144 L144 191 L159 190 C165 177 165 155 158 138Z" />
        <path fill="none" stroke="#fbf1dc" strokeWidth="3" d="M110 145 V195" />
        <circle fill="#e8b44f" strokeWidth="2.5" cx="93" cy="165" r="10" />
        <circle fill="#c94b42" stroke="none" cx="93" cy="165" r="5" />
      </g>
    ),
  },
  "pirate-coat": {
    box: "52 134 116 66",
    art: (
      <g {...outline}>
        <path fill="#8b3b4e" d="M62 138 C86 146 134 146 158 138 C165 155 165 177 159 190 C136 198 84 198 61 190 C55 177 55 155 62 138Z" />
        <path fill="#fbf1dc" d="M98 144 H122 L118 174 H102 Z" />
        <path fill="#38404a" d="M60 174 C86 180 134 180 160 174 L158 184 C134 190 86 190 62 184 Z" />
        <rect fill="#e8b44f" x="102" y="172" width="16" height="12" rx="3" />
        <circle fill="#e8b44f" stroke="none" cx="86" cy="156" r="3.5" />
        <circle fill="#e8b44f" stroke="none" cx="134" cy="156" r="3.5" />
      </g>
    ),
  },
  "ninja-suit": {
    box: "54 134 112 66",
    art: (
      <g {...outline}>
        <path fill="#2f3a45" d="M63 138 C86 146 134 146 157 138 C164 155 164 177 158 190 C136 198 84 198 62 190 C56 177 56 155 63 138Z" />
        <path fill="none" stroke="#4a5866" strokeWidth="3.5" d="M84 143 L118 174 M136 143 L102 174" />
        <path fill="#c94b42" d="M60 172 C86 178 134 178 160 172 L158 182 C134 188 86 188 62 182 Z" />
        <path fill="#c94b42" d="M126 178 L138 194 L128 196 L118 180 Z" />
      </g>
    ),
  },
  "butterfly-wings": {
    box: "22 116 176 86",
    art: (
      <g {...outline}>
        <path fill="#a98ad0" d="M74 144 C46 116 24 126 28 152 C32 168 54 170 72 164 Z" />
        <path fill="#a98ad0" d="M146 144 C174 116 196 126 192 152 C188 168 166 170 148 164 Z" />
        <path fill="#e3a3a0" d="M72 162 C46 164 36 186 52 194 C64 200 76 186 78 172 Z" />
        <path fill="#e3a3a0" d="M148 162 C174 164 184 186 168 194 C156 200 144 186 142 172 Z" />
        <circle fill="#ffe7a3" stroke="none" cx="46" cy="146" r="7" />
        <circle fill="#ffe7a3" stroke="none" cx="174" cy="146" r="7" />
        <path fill="#7cc6d4" d="M68 140 C88 147 132 147 152 140 C158 156 158 176 153 189 C133 196 87 196 67 189 C62 176 62 156 68 140Z" />
        <polygon fill="#ffe7a3" stroke="none" points={starPoints(110, 166, 10, 4.5)} />
      </g>
    ),
  },
  "rubber-duck-toy": {
    box: "152 118 56 50",
    art: (
      <g {...outline}>
        <ellipse fill="#f5cf6e" cx="178" cy="150" rx="18" ry="13" />
        <circle fill="#f5cf6e" cx="188" cy="134" r="11" />
        <path fill="#e38654" d="M197 132 L206 135 L197 139 Z" />
        <circle fill="#2e211b" stroke="none" cx="191" cy="132" r="2.2" />
      </g>
    ),
  },
  cupcake: {
    box: "154 108 52 62",
    art: (
      <g {...outline}>
        <path fill="#d9a066" d="M164 144 H196 L191 166 H169 Z" />
        <path fill="#f2a7b8" d="M160 144 C158 130 168 122 180 122 C192 122 202 130 200 144 Z" />
        <path fill="#f7c1ce" d="M168 130 C170 118 190 118 192 130 Z" />
        <circle fill="#c94b42" cx="180" cy="116" r="6" />
      </g>
    ),
  },
  "ice-cream": {
    box: "154 96 52 78",
    art: (
      <g {...outline}>
        <path fill="#d9a066" d="M166 138 H194 L180 172 Z" />
        <circle fill="#98d4bb" cx="180" cy="134" r="14" />
        <circle fill="#f2a7b8" cx="180" cy="118" r="13" />
        <circle fill="#fffaf0" cx="180" cy="105" r="10" />
        <circle fill="#c94b42" cx="180" cy="96" r="4" />
      </g>
    ),
  },
  "dino-egg": {
    box: "154 114 52 58",
    art: (
      <g {...outline}>
        <ellipse fill="#f5f1e6" cx="180" cy="144" rx="20" ry="25" />
        <circle fill="#6fa368" stroke="none" cx="172" cy="136" r="5" />
        <circle fill="#6fa368" stroke="none" cx="188" cy="148" r="6" />
        <circle fill="#9bb58a" stroke="none" cx="176" cy="156" r="4" />
        <path fill="none" stroke={ink} strokeWidth="2.5" d="M164 134 L172 139 L179 133 L187 139 L195 134" />
      </g>
    ),
  },
  "magnifying-glass": {
    box: "150 100 58 72",
    art: (
      <g {...outline}>
        <path fill="none" stroke="#8b5e3c" strokeWidth="7" d="M164 166 L176 144" />
        <circle fill="#d7eef5" fillOpacity=".7" stroke="#d8a84a" strokeWidth="6" cx="185" cy="126" r="18" />
        <circle fill="none" stroke={ink} strokeWidth="2.5" cx="185" cy="126" r="21" />
        <path {...shine} strokeWidth="3" d="M176 118 C178 114 182 112 186 112" />
      </g>
    ),
  },
  "soccer-ball": {
    box: "152 120 56 56",
    art: (
      <g {...outline}>
        <circle fill="#fffaf0" cx="180" cy="148" r="22" />
        <polygon fill="#2f353b" strokeWidth="2" points="180,138 189,145 186,155 174,155 171,145" />
        <path fill="none" stroke="#2f353b" strokeWidth="2.5" d="M180 138 V126 M189 145 L200 140 M186 155 L194 165 M174 155 L166 165 M171 145 L160 140" />
      </g>
    ),
  },
  "treasure-map": {
    box: "150 116 60 54",
    art: (
      <g {...outline}>
        <rect fill="#ead2a4" x="155" y="122" width="50" height="40" rx="5" transform="rotate(-6 180 142)" />
        <path fill="none" stroke="#8b5e3c" strokeWidth="2.5" strokeDasharray="4 4" d="M162 150 C170 142 178 148 188 134" />
        <path fill="none" stroke="#c94b42" strokeWidth="3.5" d="M184 130 L194 140 M194 130 L184 140" />
      </g>
    ),
  },
  "paintbrush-palette": {
    box: "148 112 64 58",
    art: (
      <g {...outline}>
        <path fill="#d9a066" d="M156 144 C156 126 174 118 192 122 C206 126 210 144 202 156 C194 166 174 166 164 158 C158 154 156 150 156 144 Z" />
        <circle fill="#c94b42" stroke="none" cx="172" cy="134" r="5" />
        <circle fill="#e8b44f" stroke="none" cx="186" cy="130" r="5" />
        <circle fill="#6fa7c4" stroke="none" cx="196" cy="142" r="5" />
        <circle fill="#7fae6e" stroke="none" cx="186" cy="154" r="5" />
        <circle fill="#fbf1dc" cx="170" cy="149" r="5" />
      </g>
    ),
  },
  "plush-teddy": {
    box: "152 114 56 58",
    art: (
      <g {...outline}>
        <circle fill="#b88456" cx="168" cy="126" r="7" />
        <circle fill="#b88456" cx="192" cy="126" r="7" />
        <ellipse fill="#b88456" cx="180" cy="154" rx="15" ry="14" />
        <circle fill="#b88456" cx="180" cy="134" r="14" />
        <ellipse fill="#e8c8a2" cx="180" cy="138" rx="7" ry="5.5" />
        <circle fill="#2e211b" stroke="none" cx="174" cy="132" r="2.2" />
        <circle fill="#2e211b" stroke="none" cx="186" cy="132" r="2.2" />
        <circle fill="#5a3d2b" stroke="none" cx="180" cy="136" r="2.5" />
      </g>
    ),
  },
  "electric-guitar": {
    box: "148 92 64 86",
    art: (
      <g {...outline}>
        <path fill="#d9a066" d="M180 134 L198 98 L205 102 L187 138 Z" />
        <path fill="#c94b42" d="M168 134 C156 140 152 156 160 166 C168 176 184 176 192 164 C198 154 196 142 188 136 L192 126 L180 132 L172 126 Z" />
        <circle fill="#fffaf0" strokeWidth="2.5" cx="174" cy="154" r="7" />
        <path fill="none" stroke="#fffaf0" strokeWidth="2" d="M174 152 L200 100" />
      </g>
    ),
  },
};

/** One accessory on its own, sized to fill the shop and purchase icons. */
export const AccessoryIcon = ({ id }) => (
  <svg className="accessory-icon" viewBox={accessoryArt[id].box} aria-hidden="true">
    {accessoryArt[id].art}
  </svg>
);
