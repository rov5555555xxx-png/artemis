// bodybuilder flexed arm, side view, pale skin. centred at 0,0 (~380x370)
function armBB(c){c=c||'#FBE4D4';const id='ab'+(AID++);
 const S='M0.0 226.0C0.0 226.0 0.0 210.0 0.0 210.0C0.0 210.0 13.3 191.3 22.0 184.0C30.7 176.7 41.0 170.0 52.0 166.0C63.0 162.0 76.3 159.7 88.0 160.0C99.7 160.3 112.3 163.7 122.0 168.0C131.7 172.3 140.0 179.0 146.0 186.0C152.0 193.0 158.0 210.0 158.0 210.0C158.0 210.0 162.7 190.7 168.0 182.0C173.3 173.3 181.3 164.0 190.0 158.0C198.7 152.0 210.0 147.7 220.0 146.0C230.0 144.3 241.7 145.0 250.0 148.0C258.3 151.0 265.0 157.0 270.0 164.0C275.0 171.0 278.2 181.3 280.0 190.0C281.8 198.7 281.3 207.7 281.0 216.0C280.7 224.3 278.0 240.0 278.0 240.0C278.0 240.0 283.0 221.3 284.0 212.0C285.0 202.7 284.3 193.3 284.0 184.0C283.7 174.7 283.7 164.7 282.0 156.0C280.3 147.3 277.3 138.7 274.0 132.0C270.7 125.3 262.0 116.0 262.0 116.0C262.0 116.0 244.7 115.2 236.3 116.0C228.0 116.8 220.9 120.1 211.9 120.9C203.0 121.7 191.6 121.7 182.6 120.9C173.7 120.1 165.6 119.3 158.2 116.0C150.9 112.7 143.2 107.5 138.7 101.4C134.2 95.3 132.6 87.9 131.4 79.4C130.2 70.9 130.2 59.1 131.4 50.1C132.6 41.2 134.7 32.6 138.7 25.7C142.8 18.8 148.9 13.1 155.8 8.6C162.7 4.2 171.3 0.1 180.2 -1.1C189.1 -2.3 199.3 -1.5 209.5 1.3C219.6 4.2 231.0 10.7 241.2 16.0C251.4 21.2 262.3 27.3 270.5 33.0C278.6 38.7 284.7 43.2 290.0 50.1C295.3 57.0 299.4 66.0 302.2 74.5C305.0 83.1 303.1 91.8 307.1 101.4C311.0 110.9 319.5 121.9 326.0 132.0C332.5 142.1 339.7 151.0 346.0 162.0C352.3 173.0 359.3 185.0 364.0 198.0C368.7 211.0 372.0 226.0 374.0 240.0C376.0 254.0 377.0 270.0 376.0 282.0C375.0 294.0 372.7 303.3 368.0 312.0C363.3 320.7 356.3 328.0 348.0 334.0C339.7 340.0 330.0 343.3 318.0 348.0C306.0 352.7 291.3 358.0 276.0 362.0C260.7 366.0 242.7 370.3 226.0 372.0C209.3 373.7 191.7 373.7 176.0 372.0C160.3 370.3 145.3 365.0 132.0 362.0C118.7 359.0 108.7 355.7 96.0 354.0C83.3 352.3 68.7 352.0 56.0 352.0C43.3 352.0 29.3 353.3 20.0 354.0C10.7 354.7 0.0 356.0 0.0 356.0C0.0 356.0 0.0 338.0 0.0 338.0C0.0 338.0 0.0 226.0 0.0 226.0Z';
 const sh='#D9A187',hl='#FFFFFF';
 return `<g transform="translate(-188 -198)"><defs>
<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="#EDBFA6"/></linearGradient>
<radialGradient id="${id}h"><stop offset="0" stop-color="${hl}" stop-opacity=".95"/><stop offset="1" stop-color="${hl}" stop-opacity="0"/></radialGradient>
<radialGradient id="${id}s"><stop offset="0" stop-color="${sh}" stop-opacity=".65"/><stop offset="1" stop-color="${sh}" stop-opacity="0"/></radialGradient>
<clipPath id="${id}c"><path d="${S}"/></clipPath></defs>
<path d="${S}" fill="url(#${id}g)"/>
<g clip-path="url(#${id}c)">
 <ellipse cx="200" cy="364" rx="140" ry="26" fill="url(#${id}s)"/>
 <ellipse cx="118" cy="300" rx="22" ry="64" fill="url(#${id}s)" transform="rotate(28 118 300)"/>
 <ellipse cx="236" cy="300" rx="70" ry="20" fill="url(#${id}s)" transform="rotate(-14 236 300)"/>
 <ellipse cx="362" cy="282" rx="26" ry="74" fill="url(#${id}s)"/>
 <ellipse cx="286" cy="250" rx="14" ry="30" fill="url(#${id}s)"/>
 <ellipse cx="228" cy="196" rx="54" ry="30" fill="url(#${id}h)"/>
 <ellipse cx="82" cy="190" rx="50" ry="20" fill="url(#${id}h)"/>
 <ellipse cx="330" cy="190" rx="14" ry="54" fill="url(#${id}h)" transform="rotate(-18 330 190)"/>
 <ellipse cx="250" cy="332" rx="50" ry="10" fill="url(#${id}h)" opacity=".5"/>
</g>
<g fill="none" stroke="${sh}" stroke-linecap="round" stroke-width="4.5">
 <path d="M158 216C146 250 128 296 104 332"/>
 <path d="M278 248C252 286 208 302 168 296"/>
 <path d="M330 142C340 192 330 240 304 274"/>
 <path d="M226 340C256 328 296 326 326 334" opacity=".7"/>
</g>
<path d="${S}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
<g transform="translate(290 116) scale(1.22) translate(-290 -116)">
<path d="M204 30C188 46 182 74 190 100" fill="none" stroke="${sh}" stroke-width="4.5" stroke-linecap="round"/>
<path d="M176 110C192 102 214 102 232 110M170 100C176 96 182 98 186 102" fill="none" stroke="${sh}" stroke-width="4" stroke-linecap="round"/>
<path d="M252 112C238 92 212 76 192 72C174 70 170 92 186 96C204 100 224 106 240 118Z" fill="${c}"/>
<path d="M252 110C238 92 212 76 192 72C174 70 170 92 186 96C204 100 222 106 238 116" fill="none" stroke="#C98B6E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M181 78C186 75 192 76 194 82C192 87 186 88 182 86Z" fill="#fff" stroke="#C98B6E" stroke-width="2.5"/>
<path d="M168 52C176 48 184 50 188 56" fill="none" stroke="${sh}" stroke-width="4" stroke-linecap="round"/>
<path d="M212 36C234 40 258 50 276 64" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
</g></g>`}
