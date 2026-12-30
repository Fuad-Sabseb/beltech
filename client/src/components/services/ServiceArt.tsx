export function ServiceArt({ phase }: { phase: number }) {
  switch (phase) {
    case 1:
      return (
        <svg
          viewBox="0 0 360 400"
          fill="none"
          className="h-full w-full"
          aria-label="ERPNext 3-layer architecture: General Ledger, Inventory Crate, and Finance Dashboard"
        >
          <line x1="180" y1="36" x2="180" y2="356" stroke="#D4D4D8" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="108" y1="126" x2="108" y2="294" stroke="#E5E5E2" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="252" y1="126" x2="252" y2="294" stroke="#E5E5E2" strokeWidth="0.9" strokeDasharray="3 3" />

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <polygon points="180,264 268,308 180,352 92,308" fill="#F8F7F4" />
            <polygon points="92,308 180,352 180,362 92,318" fill="#E5E5E2" />
            <polygon points="268,308 180,352 180,362 268,318" fill="#FFFFFF" />
            <polygon points="180,270 104,308 180,344" fill="#FFFFFF" />
            <polygon points="180,270 256,308 180,344" fill="#FFFFFF" />
            <line x1="180" y1="270" x2="180" y2="344" stroke="#27272A" strokeWidth="1.25" />
            <line x1="128" y1="304" x2="168" y2="284" stroke="#71717A" strokeWidth="1" strokeOpacity="0.7" />
            <line x1="138" y1="312" x2="170" y2="296" stroke="#71717A" strokeWidth="1" strokeOpacity="0.6" />
            <line x1="148" y1="320" x2="171" y2="308" stroke="#71717A" strokeWidth="1" strokeOpacity="0.6" />
            <line x1="158" y1="328" x2="172" y2="321" stroke="#0078B7" strokeWidth="1.2" />
            <line x1="192" y1="284" x2="232" y2="304" stroke="#71717A" strokeWidth="1" strokeOpacity="0.7" />
            <line x1="190" y1="296" x2="222" y2="312" stroke="#71717A" strokeWidth="1" strokeOpacity="0.6" />
            <line x1="189" y1="308" x2="212" y2="320" stroke="#71717A" strokeWidth="1" strokeOpacity="0.6" />
            <line x1="188" y1="321" x2="202" y2="328" stroke="#0078B7" strokeWidth="1.2" />
          </g>

          <g className="anim-arrow">
            <line x1="180" y1="266" x2="180" y2="236" stroke="#0078B7" strokeWidth="1.8" />
            <path d="M174 242l6-7 6 7" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <polygon points="180,152 246,185 180,218 114,185" fill="#FFFFFF" />
            <polygon points="114,185 180,218 180,256 114,223" fill="#F8F7F4" />
            <polygon points="246,185 180,218 180,256 246,223" fill="#FFFFFF" />
            <line x1="147" y1="168.5" x2="213" y2="201.5" stroke="#0078B7" strokeWidth="1.4" strokeOpacity="0.65" />
            <polygon points="196,216 232,198 232,216 196,234" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.1" />
            <g stroke="#27272A" strokeWidth="1.2">
              <line x1="130" y1="208" x2="130" y2="222" />
              <line x1="135" y1="210.5" x2="135" y2="224.5" />
              <line x1="141" y1="213.5" x2="141" y2="227.5" />
              <line x1="145" y1="215.5" x2="145" y2="229.5" />
              <line x1="152" y1="219" x2="152" y2="233" />
            </g>
          </g>

          <g className="anim-arrow">
            <line x1="180" y1="154" x2="180" y2="124" stroke="#0078B7" strokeWidth="1.8" />
            <path d="M174 130l6-7 6 7" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <rect x="86" y="42" width="188" height="90" rx="6" fill="#FFFFFF" />
            <line x1="86" y1="60" x2="274" y2="60" stroke="#E5E5E2" strokeWidth="1" />
            <circle cx="98" cy="51" r="2.2" fill="#0078B7" stroke="none" />
            <circle cx="107" cy="51" r="2.2" fill="#D4D4D8" stroke="none" />
            <circle cx="116" cy="51" r="2.2" fill="#D4D4D8" stroke="none" />
            <line x1="106" y1="114" x2="210" y2="114" stroke="#27272A" strokeWidth="1.1" />
            <rect x="114" y="96" width="14" height="18" fill="#F8F7F4" stroke="#27272A" strokeWidth="1.1" />
            <rect x="136" y="84" width="14" height="30" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.1" />
            <rect x="158" y="90" width="14" height="24" fill="#F8F7F4" stroke="#27272A" strokeWidth="1.1" />
            <rect x="180" y="72" width="14" height="42" fill="#0078B7" stroke="#0078B7" strokeWidth="1.1" />
            <rect x="208" y="70" width="54" height="24" rx="4" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.2" />
            <text
              x="235"
              y="86"
              textAnchor="middle"
              fontFamily="var(--font-jetbrains-mono), monospace"
              fontSize="10.5"
              fontWeight="600"
              fill="#0078B7"
              stroke="none"
            >
              7%/11%
            </text>
            <line x1="210" y1="104" x2="256" y2="104" stroke="#71717A" strokeWidth="1.1" strokeLinecap="round" />
            <line x1="210" y1="112" x2="244" y2="112" stroke="#D4D4D8" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 2:
      return (
        <svg
          viewBox="0 0 360 400"
          fill="none"
          className="h-full w-full"
          aria-label="Odoo modular app-block cluster with Sales, POS, HRMS, Approvals and notification badge"
        >
          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <polygon points="180,206 306,269 180,332 54,269" fill="#F8F7F4" />
            <polygon points="54,269 180,332 180,342 54,279" fill="#E5E5E2" />
            <polygon points="306,269 180,332 180,342 306,279" fill="#FFFFFF" />
            <line x1="117" y1="237.5" x2="243" y2="300.5" stroke="#D4D4D8" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="243" y1="237.5" x2="117" y2="300.5" stroke="#D4D4D8" strokeWidth="1" strokeDasharray="4 3" />
          </g>

          <g stroke="#0078B7" strokeWidth="0.9" strokeDasharray="2 3" strokeOpacity="0.55">
            <line x1="130" y1="210" x2="130" y2="250" />
            <line x1="230" y1="210" x2="230" y2="250" />
            <line x1="130" y1="264" x2="130" y2="292" />
            <line x1="230" y1="264" x2="230" y2="292" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <polygon points="130,156 178,180 130,204 82,180" fill="#FFFFFF" />
            <polygon points="82,180 130,204 130,222 82,198" fill="#F8F7F4" />
            <polygon points="178,180 130,204 130,222 178,198" fill="#FFFFFF" />
            <text x="130" y="184" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8.5" fontWeight="600" fill="#27272A" stroke="none">
              SALES
            </text>
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <polygon points="230,156 278,180 230,204 182,180" fill="#FFFFFF" />
            <polygon points="182,180 230,204 230,222 182,198" fill="#F8F7F4" />
            <polygon points="278,180 230,204 230,222 278,198" fill="#FFFFFF" />
            <text x="230" y="184" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8.5" fontWeight="600" fill="#27272A" stroke="none">
              POS
            </text>
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <polygon points="130,210 178,234 130,258 82,234" fill="#FFFFFF" />
            <polygon points="82,234 130,258 130,276 82,252" fill="#F8F7F4" />
            <polygon points="178,234 130,258 130,276 178,252" fill="#FFFFFF" />
            <text x="130" y="238" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8.5" fontWeight="600" fill="#27272A" stroke="none">
              HRMS
            </text>
          </g>

          <g stroke="#0078B7" strokeWidth="1.4" strokeLinejoin="round">
            <polygon points="230,210 278,234 230,258 182,234" fill="#E6F3FB" />
            <polygon points="182,234 230,258 230,276 182,252" fill="#FFFFFF" />
            <polygon points="278,234 230,258 230,276 278,252" fill="#E6F3FB" />
            <text x="230" y="238" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="7.5" fontWeight="600" fill="#0078B7" stroke="none">
              APPR
            </text>
          </g>

          <line x1="180" y1="118" x2="180" y2="196" stroke="#0078B7" strokeWidth="1.2" strokeDasharray="3 3" />

          <g className="anim-arrow">
            <path d="M126 78a58 58 0 0 1 0-12" stroke="#0078B7" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
            <path d="M234 66a58 58 0 0 1 0 12" stroke="#0078B7" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
            <rect x="136" y="48" width="88" height="62" rx="10" fill="#FFFFFF" stroke="#27272A" strokeWidth="1.25" />
            <circle cx="180" cy="79" r="18" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.5" />
            <path d="M172 79l5.5 5.5L189 73" stroke="#0078B7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </svg>
      );

    case 3:
      return (
        <svg
          viewBox="0 0 360 400"
          fill="none"
          className="h-full w-full"
          aria-label="Business Automation hub-and-spoke diagram connecting Biometrics, Mobile Payments, SMS, and Database"
        >
          <g stroke="#27272A" strokeWidth="1.15" strokeDasharray="4 3">
            <line x1="152" y1="176" x2="104" y2="122" />
            <line x1="208" y1="176" x2="256" y2="122" />
            <line x1="152" y1="224" x2="104" y2="278" />
            <line x1="208" y1="224" x2="256" y2="278" />
          </g>
          <g stroke="#0078B7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M121 144l8 8-9 2" />
            <path d="M239 144l-8 8 9 2" />
            <path d="M121 256l8-8-9-2" />
            <path d="M239 256l-8-8 9-2" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25">
            <rect x="44" y="64" width="68" height="72" rx="8" fill="#FFFFFF" />
            <path d="M64 108c0-10 6-18 14-18s14 8 14 18" stroke="#0078B7" strokeWidth="1.25" strokeLinecap="round" />
            <path d="M69 111c0-8 4-14 9-14s9 6 9 14" stroke="#27272A" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M74 113c0-5 2-9 4-9s4 4 4 9" stroke="#0078B7" strokeWidth="1.2" strokeLinecap="round" />
            <text x="78" y="80" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="7" fontWeight="600" fill="#71717A" stroke="none">
              BIO
            </text>
          </g>

          <g stroke="#27272A" strokeWidth="1.25">
            <rect x="248" y="62" width="64" height="76" rx="9" fill="#FFFFFF" />
            <line x1="272" y1="70" x2="288" y2="70" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="256" y="78" width="48" height="44" rx="4" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.1" />
            <text x="280" y="105" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fontWeight="700" fill="#0078B7" stroke="none">
              Br
            </text>
            <circle cx="280" cy="130" r="2.2" fill="#27272A" stroke="none" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <rect x="44" y="266" width="72" height="52" rx="6" fill="#FFFFFF" />
            <path d="M44 272l36 24 36-24" fill="none" stroke="#0078B7" strokeWidth="1.4" />
            <circle cx="106" cy="272" r="5" fill="#0078B7" stroke="#FFFFFF" strokeWidth="1.2" />
            <text x="80" y="334" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8" fontWeight="600" fill="#71717A" stroke="none">
              SMS
            </text>
          </g>

          <g stroke="#27272A" strokeWidth="1.25">
            <path d="M244 282v34c0 6.63 16.12 12 36 12s36-5.37 36-12v-34" fill="#FFFFFF" />
            <ellipse cx="280" cy="282" rx="36" ry="12" fill="#FFFFFF" />
            <path d="M244 299c0 6.63 16.12 12 36 12s36-5.37 36-12" stroke="#27272A" strokeWidth="1.1" strokeOpacity="0.55" />
            <ellipse cx="280" cy="282" rx="16" ry="5" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.1" />
            <text x="280" y="344" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8" fontWeight="600" fill="#71717A" stroke="none">
              DB
            </text>
          </g>

          <g>
            <polygon points="180,150 223,175 223,225 180,250 137,225 137,175" fill="#FFFFFF" stroke="#0078B7" strokeWidth="2" />
            <polygon points="180,160 214,180 214,220 180,240 146,220 146,180" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M166 196a16 16 0 0 1 28-6" stroke="#0078B7" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M196 184l-2 8-8-2" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M194 204a16 16 0 0 1-28 6" stroke="#0078B7" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M164 216l2-8 8 2" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </svg>
      );

    case 4:
      return (
        <svg
          viewBox="0 0 360 400"
          fill="none"
          className="h-full w-full"
          aria-label="Custom Software 3-layer stack: Cloud Server Rack, API Code Window, Desktop and Mobile UI"
        >
          <line x1="180" y1="128" x2="180" y2="288" stroke="#0078B7" strokeWidth="1.2" strokeDasharray="3 3" />

          <g stroke="#27272A" strokeWidth="1.25">
            <path d="M110 296v32c0 8.84 31.34 16 70 16s70-7.16 70-16v-32" fill="#F8F7F4" />
            <ellipse cx="180" cy="296" rx="70" ry="16" fill="#FFFFFF" />
            <path d="M110 264v32c0 8.84 31.34 16 70 16s70-7.16 70-16v-32" fill="#FFFFFF" />
            <ellipse cx="180" cy="264" rx="70" ry="16" fill="#FFFFFF" />
            <circle cx="144" cy="292" r="2.6" fill="#0078B7" stroke="none" />
            <circle cx="155" cy="294" r="2.6" fill="#0078B7" stroke="none" />
            <circle cx="144" cy="322" r="2.6" fill="#0078B7" stroke="none" />
            <circle cx="155" cy="324" r="2.6" fill="#D4D4D8" stroke="none" />
          </g>

          <g className="anim-arrow">
            <line x1="180" y1="252" x2="180" y2="230" stroke="#0078B7" strokeWidth="1.8" />
            <path d="M174 236l6-7 6 7" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25">
            <rect x="82" y="156" width="196" height="72" rx="6" fill="#FFFFFF" />
            <line x1="82" y1="174" x2="278" y2="174" stroke="#E5E5E2" strokeWidth="1" />
            <circle cx="94" cy="165" r="2.2" fill="#0078B7" stroke="none" />
            <circle cx="103" cy="165" r="2.2" fill="#D4D4D8" stroke="none" />
            <text x="128" y="209" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="22" fontWeight="600" fill="#0078B7" stroke="none">
              &lt;/&gt;
            </text>
            <line x1="168" y1="190" x2="254" y2="190" stroke="#0078B7" strokeWidth="2" strokeLinecap="round" />
            <line x1="168" y1="201" x2="234" y2="201" stroke="#27272A" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.5" />
            <line x1="168" y1="212" x2="246" y2="212" stroke="#D4D4D8" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          <g className="anim-arrow">
            <line x1="180" y1="152" x2="180" y2="130" stroke="#0078B7" strokeWidth="1.8" />
            <path d="M174 136l6-7 6 7" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25">
            <rect x="64" y="42" width="184" height="88" rx="6" fill="#FFFFFF" />
            <line x1="64" y1="60" x2="248" y2="60" stroke="#E5E5E2" strokeWidth="1" />
            <rect x="78" y="72" width="60" height="44" rx="3" fill="#F8F7F4" stroke="#E5E5E2" strokeWidth="1" />
            <rect x="148" y="72" width="82" height="18" rx="3" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1" />
            <rect x="148" y="96" width="82" height="20" rx="3" fill="#F8F7F4" stroke="#E5E5E2" strokeWidth="1" />
            <rect x="234" y="60" width="58" height="84" rx="8" fill="#FFFFFF" stroke="#27272A" strokeWidth="1.4" />
            <line x1="254" y1="68" x2="272" y2="68" stroke="#D4D4D8" strokeWidth="1.4" strokeLinecap="round" />
            <rect x="242" y="76" width="42" height="24" rx="3" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1" />
            <line x1="242" y1="110" x2="280" y2="110" stroke="#27272A" strokeWidth="1.2" strokeOpacity="0.5" />
            <line x1="242" y1="119" x2="272" y2="119" stroke="#D4D4D8" strokeWidth="1.2" />
            <circle cx="263" cy="134" r="2.2" fill="#0078B7" stroke="none" />
          </g>
        </svg>
      );

    case 5:
      return (
        <svg
          viewBox="0 0 360 400"
          fill="none"
          className="h-full w-full"
          aria-label="Bahmni EMR diagram: Patient Chart, ECG heartbeat waveform, Lab Test Tube, and Pharmacy Bottle"
        >
          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <rect x="108" y="68" width="144" height="196" rx="8" fill="#FFFFFF" />
            <rect x="150" y="54" width="60" height="24" rx="4" fill="#F8F7F4" stroke="#27272A" strokeWidth="1.25" />
            <circle cx="180" cy="64" r="3" fill="#0078B7" stroke="none" />
            <path d="M172 96h16v12h12v16h-12v12h-16v-12h-12v-16h12V96z" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.4" />
            <line x1="128" y1="160" x2="232" y2="160" stroke="#71717A" strokeWidth="1.2" strokeOpacity="0.6" />
            <line x1="128" y1="214" x2="232" y2="214" stroke="#D4D4D8" strokeWidth="1.2" />
            <line x1="128" y1="228" x2="210" y2="228" stroke="#D4D4D8" strokeWidth="1.2" />
            <line x1="128" y1="242" x2="192" y2="242" stroke="#D4D4D8" strokeWidth="1.2" />
          </g>

          <g className="anim-arrow">
            <rect x="76" y="168" width="208" height="36" rx="4" fill="#FFFFFF" stroke="#0078B7" strokeWidth="1.2" />
            <path d="M86 186h46l10-12 12 24 14-28 12 22 10-8h84" stroke="#0078B7" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <line x1="62" y1="336" x2="128" y2="336" stroke="#27272A" strokeWidth="1.4" />
            <rect x="68" y="294" width="54" height="42" fill="none" stroke="#27272A" strokeWidth="1.15" strokeDasharray="3 2" />
            <path d="M86 254h18v56a9 9 0 0 1-18 0v-56z" fill="#FFFFFF" />
            <path d="M86 286h18v24a9 9 0 0 1-18 0v-24z" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.1" />
            <line x1="82" y1="254" x2="108" y2="254" stroke="#27272A" strokeWidth="1.5" />
            <text x="95" y="352" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8" fontWeight="600" fill="#71717A" stroke="none">
              LAB
            </text>
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <rect x="242" y="264" width="46" height="14" rx="3" fill="#F8F7F4" />
            <rect x="236" y="278" width="58" height="58" rx="6" fill="#FFFFFF" />
            <rect x="244" y="292" width="42" height="28" rx="2" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.1" />
            <text x="265" y="311" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fontWeight="700" fill="#0078B7" stroke="none">
              Rx
            </text>
            <text x="265" y="352" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="8" fontWeight="600" fill="#71717A" stroke="none">
              RX
            </text>
          </g>
        </svg>
      );

    case 6:
    default:
      return (
        <svg
          viewBox="0 0 360 400"
          fill="none"
          className="h-full w-full"
          aria-label="Corporate Training diagram: Whiteboard learning curve, EN/AM bilingual playbook, trainee desks, and certificate badge"
        >
          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <rect x="74" y="42" width="212" height="106" rx="6" fill="#FFFFFF" />
            <line x1="120" y1="148" x2="108" y2="168" stroke="#27272A" strokeWidth="1.3" />
            <line x1="240" y1="148" x2="252" y2="168" stroke="#27272A" strokeWidth="1.3" />
            <line x1="100" y1="128" x2="260" y2="128" stroke="#E5E5E2" strokeWidth="1.1" />
            <path d="M108 122h32v-22h36v-22h36v-18" stroke="#27272A" strokeWidth="1.3" strokeDasharray="3 2" fill="none" />
            <path d="M108 122C146 116 184 90 242 62" stroke="#0078B7" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M232 60l11 2-6 10" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25" strokeLinejoin="round">
            <rect x="86" y="176" width="94" height="84" rx="4" fill="#FFFFFF" />
            <rect x="180" y="176" width="94" height="84" rx="4" fill="#F8F7F4" />
            <text x="133" y="200" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fontWeight="700" fill="#0078B7" stroke="none">
              EN
            </text>
            <text x="227" y="200" textAnchor="middle" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fontWeight="700" fill="#0078B7" stroke="none">
              AM
            </text>
            <line x1="104" y1="214" x2="162" y2="214" stroke="#71717A" strokeWidth="1.1" strokeOpacity="0.7" />
            <line x1="104" y1="226" x2="154" y2="226" stroke="#D4D4D8" strokeWidth="1.1" />
            <line x1="104" y1="238" x2="146" y2="238" stroke="#D4D4D8" strokeWidth="1.1" />
            <line x1="198" y1="214" x2="256" y2="214" stroke="#71717A" strokeWidth="1.1" strokeOpacity="0.7" />
            <line x1="198" y1="226" x2="248" y2="226" stroke="#D4D4D8" strokeWidth="1.1" />
            <line x1="198" y1="238" x2="240" y2="238" stroke="#D4D4D8" strokeWidth="1.1" />
          </g>

          <g stroke="#27272A" strokeWidth="1.25">
            <circle cx="96" cy="300" r="8" fill="#FFFFFF" />
            <path d="M80 326a16 14 0 0 1 32 0" fill="#F8F7F4" />
            <circle cx="152" cy="300" r="8" fill="#FFFFFF" />
            <path d="M136 326a16 14 0 0 1 32 0" fill="#F8F7F4" />
            <circle cx="208" cy="300" r="8" fill="#FFFFFF" />
            <path d="M192 326a16 14 0 0 1 32 0" fill="#F8F7F4" />
          </g>

          <g className="anim-arrow">
            <path d="M266 322l-10 28 16-8 16 8-10-28" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.3" strokeLinejoin="round" />
            <circle cx="272" cy="306" r="20" fill="#FFFFFF" stroke="#0078B7" strokeWidth="1.8" />
            <circle cx="272" cy="306" r="12" fill="#E6F3FB" stroke="#0078B7" strokeWidth="1.1" />
            <path d="M266 306l4 4 8-8" stroke="#0078B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </svg>
      );
  }
}
