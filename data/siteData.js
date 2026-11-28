export const SITE = {
    brandName: 'SequaFlow',
    companyName: 'Sequa Limited',
    shortCompanyName: 'Sequa Ltd',
    tagline: 'Making homes and businesses safer and smarter.',
    mayaTagline: 'Monitor. Manage. Keep Our Children Safe.',
    subTagline: 'Smart Solutions for School Transport & Student Safety',
    domain: 'https://sequaflow.com',
    email: 'sales@sequaflow.com',
    phoneDisplay: '0141 927 800',
    phoneHref: '+254141927800',
    whatsappHref: 'https://wa.me/254141927800',
    phones: [
        { display: '0141 927 800', href: '+254141927800', whatsapp: 'https://wa.me/254141927800' },
        { display: '0141 927 796', href: '+254141927796', whatsapp: 'https://wa.me/254141927796' },
        { display: '0141 927 798', href: '+254141927798', whatsapp: 'https://wa.me/254141927798' },
    ],
    googlePlaySequaPass: 'https://play.google.com/store/apps/details?id=com.sequa.sequapass',
    offices: [
        { name: 'Ruiru Office', address: 'Jacaranda Plaza, 2nd Floor, Ruiru' },
        { name: 'Kiambu Road Office', address: 'Elroy Hub, Kiambu Road (Opposite Five Star Estate)' },
    ],
    locationSummary: 'Ruiru (Jacaranda Plaza, 2nd Floor) & Kiambu Road (Elroy Hub, Opp. Five Star Estate)',
    postalAddress: 'Ruiru: Jacaranda Plaza, 2nd Floor | Kiambu Road: Elroy Hub (Opposite Five Star Estate)',
    socialHandle: 'Sequa Smart Solutions',
    city: 'Ruiru & Nairobi',
    country: 'Kenya',
    region: 'East Africa',
    whyChooseSequa: [
        {
            title: '99.9% System Uptime Guarantee',
            description: 'Dependable, always-on tracking and reporting when your school or organisation needs it most.',
        },
        {
            title: 'Dedicated Relationship Manager',
            description: 'A single point of contact assigned to stay closely connected with your team and ensure smooth daily operations.',
        },
        {
            title: 'In-House Developer Expertise',
            description: 'Access to a dedicated team of software developers ready to customize and scale the system as your needs grow.',
        },
    ],
    sequaGeotag: {
        title: 'Sequa Geotag',
        subtitle: 'Smarter Tracking for School Trips & Private Cars',
        summary:
            'Safety does not stop when students step off the school bus. Sequa Geotag extends protection to field trips, extracurricular excursions, and private family vehicles.',
        schoolTrips: [
            {
                title: 'Trip Protection',
                description:
                    'Compact, wearable/clip-on geotags help teachers and chaperones monitor student movement during off-campus trips.',
            },
            {
                title: 'Rapid Traceability',
                description:
                    'If a child wanders off or gets separated from the group, parents or guardians can assist the school in quickly tracing the child’s location.',
            },
        ],
        privateTransport: [
            {
                title: 'Versatile Vehicle Tracking',
                description: 'Easily deploy Sequa Geotag as a reliable location tracker for private cars.',
            },
            {
                title: 'Complete Private Transport Solution',
                description:
                    'Combine Sequa Geotag with a dashcam for added road security, incident recording, and peace of mind for private transport.',
            },
        ],
    },
};

export const SOLUTIONS = [
    {
        slug: 'maya-school-transport-management-system',
        url: '/solutions/maya-school-transport-management-system',
        shortName: 'Maya School Transport',
        name: 'Maya School Transport Management System',
        featured: true,
        category: 'School Transport & Student Safety',
        seoTitle: 'Maya School Transport Management System Kenya | SequaFlow',
        seoDescription:
            'One platform. Four portals. Every child accounted for from boarding to alighting with NFC tags, live GPS, AI dashcams with two-way speakers, optimum routing and Sequa Geotag.',
        seoKeywords:
            'Maya school transport management system Kenya, school bus tracking Nairobi, student NFC boarding tags, school transport portals Google Play, Sequa Geotag excursion safety, SequaFlow',
        heroEyebrow: 'Smart Solutions for School Transport & Student Safety',
        heroHeadline: 'One platform. Four portals. Every child accounted for, from boarding to alighting.',
        heroSubtext:
            'Monitor. Manage. Keep Our Children Safe. Maya connects School Administrators, Transport Coordinators, Bus Crew and Guardians in real time—combining student NFC tags, live GPS, AI dashcams with two-way speakers, route optimisation, fuel analytics and Sequa Geotag.',
        cardSummary:
            'Four connected portals (Admin, Coordinator, Crew & Guardian on Google Play), student NFC tags, AI dashcams, smart route optimisation and Sequa Geotag.',
        cardBenefit: 'Safe journey. Happy learners. · 4 Connected Portals',
        image: '/img/solutions/maya-school-transport-kenya.jpg',
        imageAlt: 'School bus arriving safely along a sunlit paved campus driveway at a Kenyan school',
        problemTitle: 'Why manual school transport coordination breaks down',
        problemText:
            'Managing school buses with paper rosters, delayed calls and guesswork leaves blind spots over which child boarded which bus, when vehicles depart, whether fuel is disappearing from the tank or bonnet, and how safely drivers navigate daily routes.',
        solutionTitle: 'From the bus to every portal—total school transport visibility',
        solutionText:
            'Every bus carries GPS telemetry, an NFC tag scanner, and an AI dashcam with a two-way speaker. Each student wears an NFC wristband or bag tag. Maya Cloud processes every scan, location ping and alert live across four dedicated portals—keeping journeys safe and learners happy.',
        fourPortals: [
            {
                number: '01',
                name: 'School Administrator Portal',
                platform: 'Web Command Portal',
                focus: 'Full Setup, Telemetry & Governance',
                description:
                    'Onboards vehicles, drivers, caregivers, GPS/NFC/dashcam gadgets, students and guardians. Controls fuel telemetry, live bus maps, AI dashcam alerts and route optimisation.',
            },
            {
                number: '02',
                name: 'Transport Coordinator Portal',
                platform: 'Web Operations Portal',
                focus: 'Daily Trips & Route Reconciliation',
                description:
                    'Focused operational view without onboarding clutter—assign routes and trips, monitor students onboard live, reconcile morning pickups and afternoon drop-offs, and coordinate directly with crew.',
            },
            {
                number: '03',
                name: 'Crew Portal (Driver & Caregiver)',
                platform: 'Google Play Store App',
                focus: 'PIN Trip Control & NFC Scanning',
                description:
                    'Drivers and attendants start trips by PIN, inspect assigned routes and passenger rosters, tap each student’s NFC wristband or bag tag on boarding and alighting, and close the trip.',
            },
            {
                number: '04',
                name: 'Guardian Portal',
                platform: 'Google Play Store App',
                focus: 'Real-Time Parent Peace of Mind',
                description:
                    'Sends automatic instant alerts ("Maya has used bus B") the moment a child scans onboard or alights, paired with live bus movement along the route straight to a parent’s phone.',
            },
        ],
        hardwareAndCloud: {
            busDevices: [
                'GPS Location & Start Engine Unit tracking live coordinates, stops, timings and punctual departures',
                'Cabin NFC Scanner capturing rapid tap-in boarding and tap-out alighting for every pupil',
                'AI Dashcam with Two-Way Speaker enabling live voice communication to the driver while flagging driver fatigue, unsafe actions and unauthorised passengers onboard',
                'Bonnet Opening & Low-Fuel Sensors triggering instant tamper, siphoning and refuel alerts',
            ],
            studentGear: [
                'Unique Student NFC Tag issued as a comfortable wearable wristband or durable school bag tag',
                'Optional Sequa Geotag clip-on tracker for school field trips, excursions and private family cars',
            ],
            cloudSummary:
                'Maya Cloud synchronises location pings, NFC scans, fuel tank readings, bonnet events and dashcam intelligence continuously—delivering 99.9% uptime across all four portals.',
        },
        routingCycle: [
            {
                step: '01',
                phase: 'Collect',
                detail: 'GPS continuously records real trips, pupil stops, wait durations and road timings.',
            },
            {
                step: '02',
                phase: 'Analyse',
                detail: 'Maya evaluates multi-parameter route telemetry against distance, traffic and fuel burn.',
            },
            {
                step: '03',
                phase: 'Optimise',
                detail: 'Recommends smarter, shorter bus routes that tighten schedules and feed the fuel module.',
            },
        ],
        eightModules: [
            { title: 'Fuel Consumption', detail: 'Track litres per bus, per trip and cost per pupil' },
            { title: 'Bonnet Opening', detail: 'Instant hood-tamper alerts to prevent part & fuel theft' },
            { title: 'Optimum Routing', detail: 'Collect, analyse and refine routes automatically' },
            { title: 'Driver Wellness', detail: 'AI fatigue detection & driver readiness checks' },
            { title: 'Bus Live Location', detail: 'Second-by-second GPS visibility for admin & parents' },
            { title: 'Student Pick Up', detail: 'NFC scan confirmation from boarding to alighting' },
            { title: 'Dashcam Reports', detail: 'Unauthorised passenger alerts & two-way cabin audio' },
            { title: 'Start Engine Time', detail: 'Verify punctual morning & afternoon departures' },
        ],
        rolloutSteps: [
            '1. Choose Modules',
            '2. Tailored Consultation',
            '3. Hardware & Portal Setup',
            '4. School Go-Live',
        ],
        googlePlay: {
            available: true,
            url: 'https://play.google.com/store/search?q=Maya+School+Transport+Sequa&c=apps',
            badgeText: 'Available on Google Play · Maya Crew & Guardian Apps',
        },
        schoolAlertsRealTime: [
            { title: 'Bonnet Open Alert', detail: 'Instant mobile notification the moment a school bus bonnet is opened unexpectedly.' },
            { title: 'Fuel Level Alert', detail: 'Real-time low-fuel warnings and sudden fuel-drop notifications across the fleet.' },
            { title: 'Unauthorised Passenger Alert', detail: 'AI cabin dashcam detection flagging any unauthorised person onboard.' },
        ],
        parentsVsSchools: {
            headline: 'Peace of Mind for Parents and Schools · Safe Journey. Happy Learners.',
            forParents: [
                'Know when your child boards and alights',
                'Get real-time bus location',
                'Receive instant alerts',
                'Travel with peace of mind',
            ],
            forSchools: [
                'Ensure student safety',
                'Monitor your fleet in real time',
                'Get detailed reports',
                'Improve transport efficiency',
            ],
        },
        capabilities: [
            {
                title: 'NFC Student Boarding & Alighting',
                description:
                    'Students scan wearable NFC wristbands or bag tags at every step—triggering instant guardian alerts ("Maya has used bus B") and exact onboard rosters.',
            },
            {
                title: 'AI Dashcam & Two-Way Audio',
                description:
                    'Detect driver fatigue or unsafe habits, flag unauthorised passengers inside the cabin, and speak directly to the driver through the dashcam speaker.',
            },
            {
                title: 'Live Bus Location & Guardian App',
                description:
                    'Admins, transport coordinators and parents watch live bus progress along the route via web portals and the Guardian mobile app on Google Play.',
            },
            {
                title: 'Smart Route Optimisation',
                description:
                    'Collect, analyse and optimise multi-stop bus routes to trim transit times and connect directly with fleet fuel consumption goals.',
            },
            {
                title: 'Maya Fuel & Bonnet Protection',
                description:
                    'Monitor fuel level, cost per student, bonnet opening tampering, low-fuel warnings and engine start times across every school bus.',
            },
            {
                title: 'Sequa Geotag Excursion Safety',
                description:
                    'Extend visibility beyond the bus with compact clip-on Sequa Geotags for field trips, school clubs and private family cars.',
            },
        ],
        stakeholders: [
            {
                role: 'School Administrators',
                benefit: 'Full onboarding control, 99.9% uptime guarantee, modular rollout options and a dedicated relationship manager.',
            },
            {
                role: 'Transport Coordinators',
                benefit: 'Live route assignment, passenger reconciliation, optimum routing insights, start-engine logs and fuel oversight without clutter.',
            },
            {
                role: 'Bus Crew (Drivers & Caregivers)',
                benefit: 'PIN-verified Google Play Crew App for route guidance, effortless NFC tag scanning and clean trip closure.',
            },
            {
                role: 'Parents & Guardians',
                benefit: 'Instant NFC boarding/alighting notifications and live map updates on the Guardian Google Play app—plus Sequa Geotag traceability.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Choose Modules & Map Routes',
                description: 'Select the modules your school needs—from Student Pick Up and Live Location to AI Dashcam and Fuel Analytics.',
            },
            {
                step: '02',
                title: 'Complete a Tailored School Walkthrough',
                description: 'Align your fleet size, routes, bus hardware setup and portal configuration with our implementation specialists.',
            },
            {
                step: '03',
                title: 'Install Bus Hardware & Issue NFC Tags',
                description: 'Our engineers fit GPS, NFC scanners, bonnet sensors and AI dashcams, and issue NFC wristbands or bag tags to learners.',
            },
            {
                step: '04',
                title: 'Go Live Across All Four Portals',
                description: 'Administrators, Coordinators, Crew and Guardians go live smoothly with full training and dedicated support.',
            },
        ],
        industries: [
            'Primary and secondary day schools',
            'International and private academies',
            'Schools managing multi-route bus fleets',
            'Off-campus excursions & school trips (Sequa Geotag)',
        ],
        faqs: [
            {
                q: 'How do the four portals in Maya work together?',
                a: 'The School Administrator Portal handles onboarding and full oversight; the Transport Coordinator Portal manages daily trips and reconciliation; the Crew Portal (Google Play) lets drivers and caregivers start trips via PIN and scan student NFC tags; and the Guardian Portal (Google Play) sends parents live map updates and instant boarding/alighting notifications.',
            },
            {
                q: 'How does student NFC scanning prevent children from boarding the wrong bus?',
                a: 'Every learner carries a unique NFC wristband or bag tag. When tapped on the bus NFC scanner, the Crew App verifies the pupil on the assigned trip roster and automatically pushes a confirmation notification—such as "Maya has used bus B"—to guardians.',
            },
            {
                q: 'Can our school select only the Maya modules we need?',
                a: 'Yes. Maya is modular—schools can choose the specific reporting, GPS, NFC boarding, dashcam and fuel capabilities suited to their fleet and roll out with a dedicated relationship manager.',
            },
            {
                q: 'What makes Maya’s AI dashcam and Sequa Geotag unique?',
                a: 'Maya’s AI dashcam detects driver fatigue, flags unauthorised passengers onboard and includes a two-way speaker for direct office-to-driver communication. For off-campus excursions and private cars, wearable Sequa Geotags extend child safety beyond the bus.',
            },
            {
                q: 'How do we book a live Maya demonstration?',
                a: 'Call or WhatsApp 0141 927 800 (also 0141 927 796 / 0141 927 798), email sales@sequaflow.com, or visit us at Jacaranda Plaza (Ruiru) or Elroy Hub (Kiambu Road).',
            },
        ],
        relatedSlugs: ['fleet-fuel-management-system', 'visitor-management-system', 'transport-management-system'],
        relatedIndustries: ['schools', 'transport'],
        relatedGuideSlug: 'improving-school-transport-coordination-in-kenya',
    },
    {
        slug: 'transport-management-system',
        url: '/solutions/transport-management-system',
        shortName: 'Transport Management',
        name: 'Transport Management System',
        featured: false,
        category: 'Transport Operations',
        seoTitle: 'Transport Management System Kenya | SequaFlow',
        seoDescription:
            'Organise schedules, dispatch, vehicle allocation and service communication with SequaFlow transport management solutions in Kenya.',
        seoKeywords:
            'transport management system Kenya, shuttle dispatch software Nairobi, vehicle scheduling Kenya, institutional transport software, SequaFlow',
        heroEyebrow: 'Transport Operations',
        heroHeadline: 'Coordinate schedules, dispatch and vehicles with operational clarity.',
        heroSubtext:
            'SequaFlow helps transport operators and organisations move away from disconnected spreadsheets toward structured planning, dispatch and reporting.',
        cardSummary:
            'End-to-end coordination of transport schedules, dispatch assignments, routes and operational reporting.',
        cardBenefit: 'Connected daily scheduling and dispatch control',
        image: '/img/slider/4.jpg',
        imageAlt: 'Operations specialist reviewing transport routes and digital systems in an office corridor',
        problemTitle: 'Fragmented dispatch creates delays and blind spots',
        problemText:
            'When dispatchers coordinate drivers by voice calls and track schedules on scattered sheets, minor route changes ripple into missed updates, idle vehicles and unclear accountability for managers.',
        solutionTitle: 'A single operational framework for transport teams',
        solutionText:
            'Our transport management approach connects trip scheduling, vehicle assignment, driver communication and service records so managers can monitor daily execution and respond quickly when plans change.',
        capabilities: [
            {
                title: 'Schedule and trip planning',
                description: 'Organise recurring journeys, staff shuttles and scheduled dispatches in one structured calendar.',
            },
            {
                title: 'Vehicle and driver assignment',
                description: 'Match available vehicles and qualified drivers to routes without overlapping bookings.',
            },
            {
                title: 'Dispatch coordination',
                description: 'Share trip instructions and schedule adjustments cleanly with operations staff.',
            },
            {
                title: 'Exception logging',
                description: 'Record delays, route changes and operational incidents for structured follow-up.',
            },
            {
                title: 'Stakeholder notifications',
                description: 'Keep internal teams or clients informed about scheduled transport movements.',
            },
            {
                title: 'Operational reporting',
                description: 'Review completed trips, utilisation trends and schedule adherence over time.',
            },
        ],
        stakeholders: [
            {
                role: 'Operations Managers',
                benefit: 'Clear visibility across daily schedules, vehicle readiness and service consistency.',
            },
            {
                role: 'Dispatch Teams',
                benefit: 'Reduced manual coordination and faster handling of schedule adjustments.',
            },
            {
                role: 'Drivers',
                benefit: 'Clear trip assignments and fewer conflicting instructions.',
            },
            {
                role: 'Service Recipients',
                benefit: 'More dependable communication and structured transport execution.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Review transport workflows',
                description: 'Assess your scheduling cadence, vehicle types and dispatch bottlenecks.',
            },
            {
                step: '02',
                title: 'Structure routes and rules',
                description: 'Define shift schedules, vehicle groups and approval permissions.',
            },
            {
                step: '03',
                title: 'Deploy to dispatch and drivers',
                description: 'Equip coordinators and field personnel with clear digital workflows.',
            },
            {
                step: '04',
                title: 'Monitor operational metrics',
                description: 'Review trip logs and resource utilisation to refine schedules.',
            },
        ],
        industries: [
            'Passenger and staff shuttle operators',
            'Commercial transport companies',
            'Institutional transport departments',
            'Distribution and regional logistics teams',
        ],
        faqs: [
            {
                q: 'How is a transport management system different from fleet management?',
                a: 'Transport management focuses on planning and coordinating trips, routes, dispatch and service delivery, whereas fleet management focuses on vehicle condition, utilisation, maintenance and operating costs.',
            },
            {
                q: 'Can transport management integrate with fuel and fleet oversight?',
                a: 'Yes. Organisations often combine transport coordination with Fleet Management and Fleet Fuel Management for complete visibility.',
            },
            {
                q: 'Is this suitable for Kenyan shuttle and corporate transport teams?',
                a: 'Yes. We tailor workflows around local operating schedules, urban traffic realities and multi-site coordination.',
            },
        ],
        relatedSlugs: ['fleet-management-system', 'fleet-fuel-management-system', 'maya-school-transport-management-system'],
        relatedIndustries: ['transport', 'logistics', 'schools'],
        relatedGuideSlug: 'improving-school-transport-coordination-in-kenya',
    },
    {
        slug: 'fleet-management-system',
        url: '/solutions/fleet-management-system',
        shortName: 'Fleet Management',
        name: 'Fleet Management System',
        featured: false,
        category: 'Vehicle Fleet Oversight',
        seoTitle: 'Fleet Management System Kenya | Vehicle Oversight | SequaFlow',
        seoDescription:
            'Strengthen vehicle oversight, maintenance planning, driver accountability and operational control with SequaFlow fleet management solutions in Kenya.',
        seoKeywords:
            'fleet management system Kenya, commercial vehicle tracking Nairobi, fleet maintenance logs, driver accountability Kenya, SequaFlow',
        heroEyebrow: 'Fleet Oversight & Control',
        heroHeadline: 'Maintain clear visibility and control across every vehicle in your fleet.',
        heroSubtext:
            'Equip fleet managers with organised vehicle records, utilisation oversight, maintenance scheduling and operational accountability across Kenya and East Africa.',
        cardSummary:
            'Centralised oversight of vehicle utilisation, service schedules, driver assignments and fleet records.',
        cardBenefit: 'Stronger vehicle control and maintenance discipline',
        image: '/img/solutions/hero-operations-nairobi.jpg',
        imageAlt: 'Nairobi fleet operations command centre displaying regional vehicle routes and operational dashboards',
        problemTitle: 'Growing fleets quickly outgrow manual spreadsheets',
        problemText:
            'As vehicle counts rise, tracking service intervals, compliance documents, driver handovers and actual vehicle usage becomes error-prone. Overlooked maintenance or idle capacity increases downtime and operating expenses.',
        solutionTitle: 'Organised fleet intelligence from depot to destination',
        solutionText:
            'SequaFlow’s Fleet Management System consolidates vehicle profiles, utilisation records, service reminders and operational activity so managers know the status of every asset without chasing paperwork.',
        capabilities: [
            {
                title: 'Centralised vehicle registry',
                description: 'Keep registration, insurance, inspection dates and vehicle specifications organised in one place.',
            },
            {
                title: 'Utilisation visibility',
                description: 'See which vehicles are active, available or underutilised across routes and departments.',
            },
            {
                title: 'Maintenance scheduling',
                description: 'Track service intervals and repair logs to reduce unexpected vehicle breakdowns.',
            },
            {
                title: 'Driver assignment logs',
                description: 'Maintain clear records linking drivers to specific vehicles and shifts.',
            },
            {
                title: 'Journey oversight',
                description: 'Review trip and location visibility where compatible tracking hardware is deployed.',
            },
            {
                title: 'Management reporting',
                description: 'Generate structured fleet activity summaries for leadership and finance reviews.',
            },
        ],
        stakeholders: [
            {
                role: 'Fleet Managers',
                benefit: 'Proactive maintenance awareness and cleaner asset control across all vehicles.',
            },
            {
                role: 'Finance & Procurement',
                benefit: 'Better visibility into vehicle lifecycle costs and utilisation.',
            },
            {
                role: 'Operations Supervisors',
                benefit: 'Confidence that dispatched vehicles are compliant and service-ready.',
            },
            {
                role: 'Drivers',
                benefit: 'Clearer handover accountability and safer, well-maintained vehicles.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Audit fleet assets',
                description: 'Catalog vehicle classes, service histories and compliance renewal dates.',
            },
            {
                step: '02',
                title: 'Define monitoring scope',
                description: 'Confirm software workflows and any compatible telemetry or tracking requirements.',
            },
            {
                step: '03',
                title: 'Configure alerts and logs',
                description: 'Set up service reminders, driver assignment tracking and reporting views.',
            },
            {
                step: '04',
                title: 'Manage by exception',
                description: 'Focus supervisory attention on overdue maintenance, idle assets and anomalies.',
            },
        ],
        industries: [
            'Logistics and distribution fleets',
            'Service and field engineering companies',
            'Corporate and NGO vehicle pools',
            'Commercial passenger and school transport fleets',
        ],
        faqs: [
            {
                q: 'What does a fleet management system help us track?',
                a: 'It helps organise vehicle records, driver assignments, utilisation, maintenance schedules, compliance renewals and supported journey or telemetry activity.',
            },
            {
                q: 'Does SequaFlow require specific tracking hardware?',
                a: 'Requirements depend on whether you need software-based fleet administration or live vehicle telemetry. We review your existing hardware and operational goals during consultation.',
            },
            {
                q: 'Can we pair Fleet Management with Fleet Fuel Management?',
                a: 'Yes. Many organisations implement both together so vehicle utilisation and fuel consumption records sit side by side.',
            },
        ],
        relatedSlugs: ['fleet-fuel-management-system', 'transport-management-system', 'business-automation'],
        relatedIndustries: ['logistics', 'transport', 'corporate'],
        relatedGuideSlug: 'controlling-fleet-fuel-expenses-in-east-africa',
    },
    {
        slug: 'fleet-fuel-management-system',
        url: '/solutions/fleet-fuel-management-system',
        shortName: 'Maya Fuel Management',
        name: 'Fleet Fuel Management System (Powered by Maya)',
        featured: true,
        category: 'Fuel Monitoring & Cost Control',
        seoTitle: 'Maya Fleet Fuel Management System Kenya | Know Every Litre | SequaFlow',
        seoDescription:
            'Is your fleet losing fuel without you knowing? Make every litre count across buses, trucks and company cars with live tank levels, drop alerts, km/L metrics and tank reconciliation.',
        seoKeywords:
            'fleet fuel management system Kenya, Maya fuel telemetry, fuel siphoning detection Nairobi, bonnet open alerts, km/L fleet efficiency, fuel tank reconciliation Kenya',
        heroEyebrow: 'Featured Fleet Telemetry · Powered by Maya',
        heroHeadline: 'Is your fleet losing fuel without you knowing? Let us make every litre count.',
        heroSubtext:
            'One connected system to protect every litre across school buses, commercial trucks and company vehicles—eliminating silent siphoning, unexplained consumption and paper receipts that never match the tank.',
        cardSummary:
            'Know every litre live: tank levels, refuelling logs, sudden fuel-drop & bonnet alerts, km/L benchmarks, cost per trip/student/client and tank reconciliation.',
        cardBenefit: 'Know every litre · Protect budgets across buses, trucks & cars',
        image: '/img/solutions/fleet-fuel-management-kenya.jpg',
        imageAlt: 'Commercial fleet vans and cargo trucks parked beside an organised fueling bay at a Kenyan logistics depot',
        problemTitle: 'The 3 ways fleet fuel disappears without you knowing',
        problemText:
            'Across Kenyan bus, haulage and corporate fleets, margins bleed silently through fuel theft (siphoning you never see), unexplained consumption (litres burned with no trip to match), and inaccurate records (receipts that never match what actually entered the tank).',
        solutionTitle: 'Know every litre—from tank sensor to driver & route reconciliation',
        solutionText:
            'Powered by Maya telemetry, SequaFlow measures fuel directly inside the tank, verifies every refuelling event with time and location, triggers instant bonnet-opening and fuel-drop alerts, and reconciles fuel purchased against fuel detected across every vehicle, driver and route.',
        threeFuelLeaks: [
            {
                number: '01',
                title: 'Fuel Theft',
                subtitle: 'Siphoning You Never See',
                description:
                    'Unauthorised draws at depots, stops or overnight parking vanish silently without live tank sensors and bonnet tamper alerts.',
            },
            {
                number: '02',
                title: 'Unexplained Consumption',
                subtitle: 'Litres Burned With No Trip to Match',
                description:
                    'Excessive idling, off-route detours and unapproved errands quietly drain fuel budgets when fuel isn’t tied directly to GPS trips.',
            },
            {
                number: '03',
                title: 'Inaccurate Records',
                subtitle: 'Receipts That Do Not Match the Tank',
                description:
                    'Loose pump dockets and manual spreadsheets cannot verify whether the exact litres paid for actually entered your vehicle’s tank.',
            },
        ],
        nineFuelMetrics: [
            { metric: 'Fuel Level', insight: 'Current fuel in litres per vehicle, tracked live' },
            { metric: 'Refuelling', insight: 'Exact time, GPS location and litres added' },
            { metric: 'Fuel Drops', insight: 'Instant alerts for unexpected tank fuel loss' },
            { metric: 'Consumption', insight: 'Verified litres consumed per trip' },
            { metric: 'Fuel Efficiency', insight: 'Kilometres per litre (km/L) per asset' },
            { metric: 'Fuel Cost', insight: 'Cost per trip, per student, or per client' },
            { metric: 'Driver Performance', insight: 'Fuel efficiency compared driver by driver' },
            { metric: 'Route Performance', insight: 'Fuel burn by route—spot high-cost corridors' },
            { metric: 'Reconciliation', insight: 'Fuel purchased versus fuel actually detected' },
        ],
        broaderSuiteAlerts: [
            {
                title: 'Bonnet Open & Low-Fuel Alerts',
                description: 'Know the instant a vehicle bonnet opens unexpectedly or tank levels drop below threshold.',
            },
            {
                title: 'Live GPS Route Context',
                description: 'Cross-reference every fuel spike or fill directly against exact stops, engine hours and trip distance.',
            },
            {
                title: 'AI Dashcam Safety Integration',
                description: 'Pair fuel oversight with AI dashcam fatigue detection, unauthorised passenger alerts and two-way cabin audio.',
            },
        ],
        capabilities: [
            {
                title: 'Live Fuel Level & Refuelling Verification',
                description:
                    'See exact litres in every tank live and log the precise time, location and litres added at every refuel.',
            },
            {
                title: 'Fuel Drops & Bonnet Opening Alerts',
                description:
                    'Detect unexpected drops in tank volume or unauthorised bonnet access immediately—stopping theft before it compounds.',
            },
            {
                title: 'Consumption & km/L Efficiency',
                description:
                    'Measure litres consumed per trip alongside exact kilometres per litre (km/L) within your fleet’s operating baseline.',
            },
            {
                title: 'Cost per Trip, Student or Client',
                description:
                    'Allocate fuel expense accurately down to individual routes, school runs or commercial client deliveries.',
            },
            {
                title: 'Driver & Route Performance',
                description:
                    'Compare km/L by driver and identify highest-burn routes so operations managers coach effectively and refine dispatch.',
            },
            {
                title: 'Automated Purchase vs. Tank Reconciliation',
                description:
                    'Match fuel receipts and card purchases directly against litres actually detected in the vehicle tank.',
            },
        ],
        stakeholders: [
            {
                role: 'Fleet & Logistics Directors',
                benefit: 'Eliminate blind spots across buses, trucks and company cars with live tank visibility and route comparisons.',
            },
            {
                role: 'Finance & Audit Teams',
                benefit: 'Automatic reconciliation comparing fuel purchased versus fuel physically detected in each tank.',
            },
            {
                role: 'School & Transport Managers',
                benefit: 'Cost per trip and per student clarity, plus bonnet-open tamper protection and low-fuel alerts.',
            },
            {
                role: 'Drivers',
                benefit: 'Fair, objective km/L and route metrics that reward disciplined driving instead of guesswork.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Audit Vehicles & Refuelling Points',
                description: 'Review your buses, trucks or company cars and map where fuel theft, unverified receipts or high-burn routes occur.',
            },
            {
                step: '02',
                title: 'Install Maya Fuel Telemetry & Sensors',
                description: 'Equip fleet tanks, bonnets and GPS units to measure real-time fuel levels, fills, drops and trip mileage.',
            },
            {
                step: '03',
                title: 'Track the 9 Core Fuel Metrics Live',
                description: 'Monitor refuelling locations, sudden drops, km/L, driver efficiency, route burn and purchase-vs-tank reconciliation.',
            },
            {
                step: '04',
                title: 'Act on Alerts & Control Cost',
                description: 'Respond immediately to bonnet or fuel-drop notifications and optimise high-burn routes for ongoing savings.',
            },
        ],
        industries: [
            'Commercial logistics and haulage fleets',
            'Distribution and FMCG delivery vehicles',
            'Schools and passenger coach operators',
            'Corporate, NGO and utility service fleets',
        ],
        faqs: [
            {
                q: 'What makes Maya Fleet Fuel Management different from paper fuel cards?',
                a: 'Fuel cards only tell you what was billed at the pump. Powered by Maya, our system measures litres directly inside the tank—revealing fuel level live, exact litres added on refuel, sudden fuel drops, bonnet opening events and purchase-vs-tank reconciliation.',
            },
            {
                q: 'Does SequaFlow guarantee a specific percentage of fuel savings?',
                a: 'No honest provider promises a fixed savings percentage up front—results depend on your fleet condition, route congestion, driver behaviour and follow-through. What we guarantee is complete visibility across all 9 fuel metrics so leaks cannot hide.',
            },
            {
                q: 'Can it track fuel cost per trip, per student or per client?',
                a: 'Yes. Combining tank consumption with live GPS routes calculates fuel cost down to the specific trip, school learner route or delivery client.',
            },
            {
                q: 'Does it work on school buses as well as trucks and company cars?',
                a: 'Yes—one connected Maya platform protects school buses, heavy commercial trucks, delivery vans and corporate pool vehicles.',
            },
        ],
        relatedSlugs: ['maya-school-transport-management-system', 'fleet-management-system', 'transport-management-system'],
        relatedIndustries: ['logistics', 'transport', 'schools'],
        relatedGuideSlug: 'controlling-fleet-fuel-expenses-in-east-africa',
    },
    {
        slug: 'visitor-management-system',
        url: '/solutions/visitor-management-system',
        shortName: 'SequaPass VMS',
        name: 'SequaPass Visitor Management System',
        featured: true,
        category: 'Digital Access & Gate Security',
        seoTitle: 'SequaPass Visitor Management System Kenya | Live on Google Play | SequaFlow',
        seoDescription:
            'Safety is Peace. Secure. Smart. Seamless. SequaPass (on Google Play) connects a 3-step Tenant Portal, one-scan Guard Portal and Estate Management with QR and 6-digit gate passes.',
        seoKeywords:
            'SequaPass visitor management system Kenya, digital gate pass app Google Play, QR visitor check-in Nairobi, estate gate security Kenya, 6-digit access code VMS',
        heroEyebrow: 'Safety is Peace · Live on Google Play',
        heroHeadline: 'Two portals, one secure gate. Every detail, in one scan.',
        heroSubtext:
            'Live on Google Play (com.sequa.sequapass), SequaPass replaces slow, exposed paper gate books with a 3-step Tenant Portal, a rapid Guard Portal and Estate Management verification—issuing automatic QR codes and 6-digit access PINs.',
        cardSummary:
            'Live on Google Play: Tenant Portal (3-step booking), Guard Portal (one-scan check-in/deny), dual QR + 6-digit codes, auto-expiring passes and Estate Management oversight.',
        cardBenefit: 'Secure · Smart · Seamless · Live on Google Play',
        image: '/img/solutions/sequapass-visitor-management.jpg',
        imageAlt: 'Modern corporate office reception desk with a digital tablet visitor check-in kiosk and glass security turnstiles',
        problemTitle: 'Paper gate books leave security gaps, privacy leaks and gate queues',
        problemText:
            'Handwritten visitor books expose earlier guests’ names and phone numbers to anyone at the gate, slow security guards down with manual calls to hosts, and leave estates and offices with illegible records when an incident occurs.',
        solutionTitle: 'One pass, two ways in—verified across Tenant, Guard and Estate portals',
        solutionText:
            'Residents or office hosts pre-book visitors in 3 quick steps and share a time-limited pass. Guards scan the QR code or enter the 6-digit PIN in seconds, log transport mode, and check the guest in or deny entry with mandatory remarks—while Estate Management retains total account control.',
        googlePlay: {
            available: true,
            packageId: 'com.sequa.sequapass',
            url: 'https://play.google.com/store/apps/details?id=com.sequa.sequapass',
            badgeText: 'Live on Google Play · com.sequa.sequapass',
        },
        threePortals: [
            {
                number: '01',
                name: 'Tenant Portal',
                subtitle: '3-Step Pre-Booking in Seconds',
                points: [
                    'Guided 3-step flow: Details -> Schedule -> Review',
                    'Import guests straight from phone contacts or save frequent contacts to book immediately or later',
                    'Support individual or group visits across 1-day or multi-day windows, marked Coming-In or Going-Out',
                    'Share passes in one tap, inspect recent bookings, call the estate manager directly and carry a Verified Resident badge',
                ],
            },
            {
                number: '02',
                name: 'Guard Portal',
                subtitle: 'Every Detail, in One Scan',
                points: [
                    'Scan the guest’s QR code or enter their 6-digit access code in seconds at the barrier',
                    'Instantly displays visitor name, host, house/unit number, purpose, duration, issue time, visit type and status ("Ready for Check-in")',
                    'Captures mandatory transport mode (walk-in, private vehicle, taxi/delivery) on arrival',
                    'One-tap Check In, Deny Access (with required denial remarks), or Enter Another Code for fast queues',
                ],
            },
            {
                number: '03',
                name: 'Estate & Facility Management',
                subtitle: 'Verified Governance & Records',
                points: [
                    'Issues verified resident, guard and manager accounts—preventing unauthorised open public sign-ups',
                    'Maintains protected digital records and full audit trails of approved and denied gate events',
                    'Centralised administration across single or multi-gate estates and corporate facilities',
                ],
            },
        ],
        dualPass: {
            title: 'One pass, two ways in',
            subtitle: 'Inclusive access whether your guest carries a smartphone or not',
            qrMode: {
                title: 'QR Code Gate Pass',
                badge: 'For Smartphone Visitors',
                description:
                    'Shared via WhatsApp or SMS in one tap and scanned instantly by gate security with the Guard Portal camera.',
            },
            pinMode: {
                title: '6-Digit Access Code',
                badge: 'Inclusive Non-Smartphone Access',
                description:
                    'Short, secure numeric PIN read out at the gate—ideal for deliveries, artisans and guests without smartphones.',
            },
            privacyRules: [
                'Passes expire automatically at the end of the scheduled access window',
                'Visitor ID number field is optional to respect guest data privacy',
            ],
        },
        eightBenefits: [
            { title: 'Stronger Security', detail: 'Verified host pre-authorisation replaces unverified walk-ins' },
            { title: 'Seconds-Fast Gate Flow', detail: 'One scan or 6-digit lookup eliminates gate queues' },
            { title: 'Clean Digital Records', detail: 'Searchable, legible logs replace torn paper registers' },
            { title: 'Resident Convenience', detail: 'Contact import, group passes and 1-tap sharing' },
            { title: 'Inclusive Access', detail: 'Works seamlessly with or without a guest smartphone' },
            { title: 'Guard Accountability', detail: 'Mandatory transport mode & required remarks when denying entry' },
            { title: 'Data Protection', detail: 'No open book on the gate desk and optional ID entry' },
            { title: 'Paperless Operations', detail: 'Zero physical logbooks to buy, store or lose' },
        ],
        sixPhasePlan: [
            { step: '01', phase: 'Discovery', detail: 'Map gates, resident/tenant structure and property access rules' },
            { step: '02', phase: 'Setup', detail: 'Configure estate hierarchy, guard posts and pass policies' },
            { step: '03', phase: 'Onboarding', detail: 'Estate Management verifies and provisions resident & guard accounts' },
            { step: '04', phase: 'Training', detail: 'Practical gate training for security guards and host orientation' },
            { step: '05', phase: 'Go-Live', detail: 'Switch gates to QR & 6-digit verification with live support' },
            { step: '06', phase: 'Support', detail: '99.9% uptime, dedicated account manager & Google Play updates' },
        ],
        governanceSummary:
            'Built for verified Estate Management control—resident, guard and manager accounts are provisioned cleanly without open public registration, keeping property security tightly governed.',
        capabilities: [
            {
                title: '3-Step Resident & Host Pre-Booking',
                description: 'Book individual or group guests across 1-day or multi-day windows via Details -> Schedule -> Review, with phone contact import.',
            },
            {
                title: 'Dual QR Code & 6-Digit Access PIN',
                description: 'Give smartphone visitors an instant QR code and non-smartphone visitors a clean 6-digit PIN—both auto-expiring after use.',
            },
            {
                title: 'Instant Guard Verification Screen',
                description: 'Shows visitor name, host, house number, purpose, duration, issue time, visit type and "Ready for Check-in" status in one scan.',
            },
            {
                title: 'Transport Mode & Denial Remarks',
                description: 'Requires transport mode logging at check-in and written remarks whenever a guard denies entry—delivering true accountability.',
            },
            {
                title: 'Verified Accounts Only (No Open Sign-Up)',
                description: 'Estate or facility managers provision verified resident and guard accounts so strangers cannot self-register.',
            },
            {
                title: 'Live Android App on Google Play',
                description: 'Tenants and security teams run SequaPass natively on Android smartphones and gate tablets (com.sequa.sequapass).',
            },
        ],
        stakeholders: [
            {
                role: 'Security & Gate Guards',
                benefit: 'Verify expected guests in seconds via QR or 6-digit PIN with clear check-in, transport mode and deny-with-remarks controls.',
            },
            {
                role: 'Estate Residents & Office Hosts',
                benefit: 'Import contacts, issue 1-day or multi-day passes in 3 taps, share effortlessly and reach estate management directly.',
            },
            {
                role: 'Estate & Property Managers',
                benefit: 'Full verified-account governance, protected audit logs and seamless oversight across gates.',
            },
            {
                role: 'Visitors, Contractors & Couriers',
                benefit: 'Fast, dignified arrival—using either a QR pass on a smartphone or an inclusive 6-digit code.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Discovery & Property Setup',
                description: 'Map gates, resident/office directories and security rules, then configure your verified SequaPass estate workspace.',
            },
            {
                step: '02',
                title: 'Verified Account Onboarding',
                description: 'Estate Management activates Verified Resident and Guard accounts—preventing unauthorised open public registration.',
            },
            {
                step: '03',
                title: 'Guard & Resident Training',
                description: 'Equip gate personnel and residents with the Google Play app (com.sequa.sequapass) for 3-step booking and 1-scan check-in.',
            },
            {
                step: '04',
                title: 'Go-Live & Ongoing Support',
                description: 'Retire paper gate books for good with real-time audit trails, auto-expiring passes and dedicated Sequa Ltd support.',
            },
        ],
        industries: [
            'Residential estates and gated communities',
            'Corporate offices and commercial towers',
            'Schools, colleges and hospitals',
            'Industrial parks and managed facilities',
        ],
        faqs: [
            {
                q: 'Is SequaPass available on mobile app stores?',
                a: 'Yes! SequaPass is live and available on the Google Play Store (package ID: com.sequa.sequapass) for verified residents, tenants, security guards and estate teams.',
            },
            {
                q: 'What if a visitor or delivery rider does not have a smartphone?',
                a: 'SequaPass supports "One pass, two ways in"—alongside the QR code for smartphone users, every pass includes a 6-digit numeric access code that guards can type in seconds.',
            },
            {
                q: 'How is SequaPass rolled out across a residential estate or office park?',
                a: 'Sequa Limited works directly with Estate or Facility Management through our 6-phase rollout—Discovery, Setup, Onboarding, Training, Go-Live and Support—ensuring verified accounts for residents, hosts and guards.',
            },
            {
                q: 'How do you stop strangers from signing up on the app?',
                a: 'SequaPass has no open public sign-up. Only verified Estate Management administrators can issue and activate Tenant, Guard and Manager accounts.',
            },
        ],
        relatedSlugs: ['smart-security-systems', 'maya-school-transport-management-system', 'business-automation'],
        relatedIndustries: ['facilities', 'corporate', 'schools', 'security-institutions'],
        relatedGuideSlug: 'moving-beyond-paper-visitor-logbooks',
    },
    {
        slug: 'smart-security-systems',
        url: '/solutions/smart-security-systems',
        shortName: 'Smart Security Systems',
        name: 'Smart Security Systems',
        featured: false,
        category: 'Security & Monitoring',
        seoTitle: 'Smart Security Systems Kenya | Access & Surveillance | SequaFlow',
        seoDescription:
            'Integrate access control, video surveillance and remote monitoring for homes and commercial premises in Kenya with SequaFlow.',
        seoKeywords:
            'smart security systems Kenya, commercial CCTV and access control Nairobi, biometric door access Ruiru Kiambu, gate security monitoring, SequaFlow',
        heroEyebrow: 'Connected Property Protection',
        heroHeadline: 'Practical security technology built around how your property operates.',
        heroSubtext:
            'Combine access control, video surveillance and remote monitoring awareness to strengthen protection for homes, commercial buildings and institutions in Kenya.',
        cardSummary:
            'Integrated access control, surveillance and alert workflows tailored to commercial and residential sites.',
        cardBenefit: 'Stronger perimeter awareness and access oversight',
        image: '/img/solutions/smart-security-systems-kenya.jpg',
        imageAlt: 'Modern glass commercial building entrance equipped with biometric access control reader and overhead security camera',
        problemTitle: 'Isolated security hardware creates blind spots',
        problemText:
            'Many properties install cameras, gate barriers or door locks independently, leaving security staff to piece together incidents after the fact without unified visibility or clear alert procedures.',
        solutionTitle: 'Aligned access, monitoring and response workflows',
        solutionText:
            'SequaFlow helps organisations plan and deploy smart security setups that align physical entry controls, surveillance coverage and remote monitoring awareness with real site procedures.',
        capabilities: [
            {
                title: 'Biometric and smart access control',
                description: 'Manage authorised entry to sensitive rooms, offices and perimeter doors.',
            },
            {
                title: 'Video surveillance planning',
                description: 'Establish clear camera coverage across entry points, yards and shared corridors.',
            },
            {
                title: 'Remote monitoring visibility',
                description: 'Enable authorised personnel to review live feeds and event alerts where supported.',
            },
            {
                title: 'Visitor workflow integration',
                description: 'Pair physical access procedures with SequaPass digital visitor registration.',
            },
            {
                title: 'Permission lifecycle control',
                description: 'Grant or revoke staff access promptly when roles or staffing change.',
            },
            {
                title: 'Site-specific architecture',
                description: 'Design around local power resilience, connectivity and property layout realities.',
            },
        ],
        stakeholders: [
            {
                role: 'Property Owners & Homeowners',
                benefit: 'Greater peace of mind with structured visibility over access and perimeter activity.',
            },
            {
                role: 'Facility & Security Managers',
                benefit: 'Clearer oversight across entry points and fewer blind spots.',
            },
            {
                role: 'Business Operations',
                benefit: 'Controlled access to stockrooms, server rooms and operational zones.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Site assessment',
                description: 'Identify entry points, restricted areas, lighting, power backup and network reach.',
            },
            {
                step: '02',
                title: 'System design',
                description: 'Select access control, surveillance and monitoring workflows matched to site risks.',
            },
            {
                step: '03',
                title: 'Deployment and configuration',
                description: 'Install, configure user permissions and test alert handling procedures.',
            },
            {
                step: '04',
                title: 'Operational handover',
                description: 'Train responsible staff on daily monitoring and access governance.',
            },
        ],
        industries: [
            'Commercial offices and retail centres',
            'Warehouses and logistics yards',
            'Schools, clinics and institutional campuses',
            'Residential estates and private homes',
        ],
        faqs: [
            {
                q: 'Do all properties require the same smart security setup?',
                a: 'No. Equipment and workflows depend on site layout, entry volume, power resilience, network availability and operational risk.',
            },
            {
                q: 'Can smart security systems be combined with SequaPass?',
                a: 'Yes. Integrating visitor registration with physical access procedures strengthens overall site governance.',
            },
            {
                q: 'How do we request a security consultation?',
                a: 'Use our consultation form to share your property type, location in Kenya and security priorities.',
            },
        ],
        relatedSlugs: ['visitor-management-system', 'business-automation', 'fleet-management-system'],
        relatedIndustries: ['security-institutions', 'facilities', 'corporate'],
        relatedGuideSlug: 'planning-integrated-smart-security-for-commercial-buildings',
    },
    {
        slug: 'business-automation',
        url: '/solutions/business-automation',
        shortName: 'Business Automation',
        name: 'Business Automation and Smart Solutions',
        featured: false,
        category: 'Workflow & Process Digitalisation',
        seoTitle: 'Business Automation Solutions Kenya | Smart Workflows | SequaFlow',
        seoDescription:
            'Replace repetitive manual administration with practical business automation and connected digital workflows tailored for Kenyan organisations.',
        seoKeywords:
            'business automation Kenya, digital workflow software Nairobi, paperless operations SME Kenya, operational reporting dashboards, SequaFlow',
        heroEyebrow: 'Operational Digitalisation',
        heroHeadline: 'Turn repetitive manual administration into connected digital workflows.',
        heroSubtext:
            'SequaFlow works with organisations in Kenya to simplify everyday operations, connect data across teams and improve management visibility without unnecessary complexity.',
        cardSummary:
            'Practical digital workflows, structured data capture, approvals and operational reporting for growing teams.',
        cardBenefit: 'Less manual friction and clearer team accountability',
        image: '/img/services/1.jpg',
        imageAlt: 'Kenyan operations team reviewing connected digital dashboards on tablets and laptops',
        problemTitle: 'Manual hand-offs slow down growing teams',
        problemText:
            'When requests, approvals, inspections and daily reports travel through paper forms, spreadsheets and informal chat threads, important details get lost and managers lack a reliable view of what is pending or complete.',
        solutionTitle: 'Practical automation focused on real bottlenecks',
        solutionText:
            'We help businesses identify high-friction recurring processes and implement clean digital workflows—connecting forms, notifications, approval steps and reporting so teams move faster with fewer errors.',
        capabilities: [
            {
                title: 'Structured digital data capture',
                description: 'Replace scattered paper checklists and chat updates with validated digital forms.',
            },
            {
                title: 'Approval and task routing',
                description: 'Make ownership and next steps explicit across operations, finance and management.',
            },
            {
                title: 'Timely notifications',
                description: 'Keep responsible staff informed when requests or exceptions need action.',
            },
            {
                title: 'System integration support',
                description: 'Connect transport, access, fleet and operational data where workflows overlap.',
            },
            {
                title: 'Centralised operational records',
                description: 'Maintain searchable histories of requests, inspections and completed tasks.',
            },
            {
                title: 'Management dashboards and reports',
                description: 'Surface clear operational summaries to support everyday leadership decisions.',
            },
        ],
        stakeholders: [
            {
                role: 'Business Owners & Executives',
                benefit: 'Clearer operational visibility without chasing manual status updates.',
            },
            {
                role: 'Operations & Admin Teams',
                benefit: 'Less repetitive data re-entry and fewer lost hand-offs.',
            },
            {
                role: 'Field & Branch Staff',
                benefit: 'Simple, mobile-friendly workflows for daily reporting and requests.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Identify recurring friction',
                description: 'Map one or two high-frequency processes slowed down by manual work.',
            },
            {
                step: '02',
                title: 'Design the target workflow',
                description: 'Agree on required inputs, approval rules and reporting outputs.',
            },
            {
                step: '03',
                title: 'Build and test with users',
                description: 'Roll out a focused digital workflow with practical team onboarding.',
            },
            {
                step: '04',
                title: 'Expand incrementally',
                description: 'Connect additional workflows once the core process is running smoothly.',
            },
        ],
        industries: [
            'Growing SMEs and multi-branch enterprises',
            'Logistics, transport and field-service firms',
            'Schools and administrative institutions',
            'Property and facility management companies',
        ],
        faqs: [
            {
                q: 'Do we need to automate everything at once?',
                a: 'No. The most successful automation projects start with one frequent, predictable bottleneck and expand gradually once teams adopt the workflow.',
            },
            {
                q: 'Can business automation connect with SequaFlow’s fleet or visitor tools?',
                a: 'Yes. We design solutions that fit alongside your transport, fleet, fuel and access workflows.',
            },
            {
                q: 'How do we scope an automation project?',
                a: 'Book a consultation and walk our team through the manual process you want to improve. We will recommend a practical scope and next steps.',
            },
        ],
        relatedSlugs: ['fleet-fuel-management-system', 'visitor-management-system', 'transport-management-system'],
        relatedIndustries: ['corporate', 'logistics', 'facilities'],
        relatedGuideSlug: 'moving-beyond-paper-visitor-logbooks',
    },
];

export const INDUSTRIES = [
    {
        id: 'schools',
        title: 'Schools & Educational Institutions',
        summary:
            'Primary, secondary and international schools coordinating daily bus routes, learner pick-ups, campus visitor access and parent communication.',
        challenges: [
            'Coordinating multi-route bus schedules and last-minute roster changes',
            'Providing parents with dependable transport communication',
            'Controlling campus visitor entry across gates and reception desks',
        ],
        recommendedSolutions: [
            { name: 'Maya School Transport Management System', url: '/solutions/maya-school-transport-management-system' },
            { name: 'SequaPass Visitor Management System', url: '/solutions/visitor-management-system' },
            { name: 'Smart Security Systems', url: '/solutions/smart-security-systems' },
        ],
    },
    {
        id: 'transport',
        title: 'Transport Companies',
        summary:
            'Passenger shuttle operators, corporate transport providers and commercial fleets seeking tighter dispatch discipline and route accountability.',
        challenges: [
            'Managing recurring trip schedules and driver assignments',
            'Monitoring fleet readiness and reducing unplanned downtime',
            'Tracking fuel spend across high-mileage vehicles',
        ],
        recommendedSolutions: [
            { name: 'Transport Management System', url: '/solutions/transport-management-system' },
            { name: 'Fleet Management System', url: '/solutions/fleet-management-system' },
            { name: 'Fleet Fuel Management System', url: '/solutions/fleet-fuel-management-system' },
        ],
    },
    {
        id: 'logistics',
        title: 'Logistics & Distribution Businesses',
        summary:
            'Haulage operators, FMCG distributors and supply-chain fleets focused on vehicle utilisation, dispatch control and fuel accountability.',
        challenges: [
            'Reconciling fuel purchases against routes and vehicle mileage',
            'Maintaining vehicle maintenance schedules across active depots',
            'Eliminating manual paper hand-offs at loading bays and gates',
        ],
        recommendedSolutions: [
            { name: 'Fleet Fuel Management System', url: '/solutions/fleet-fuel-management-system' },
            { name: 'Fleet Management System', url: '/solutions/fleet-management-system' },
            { name: 'Transport Management System', url: '/solutions/transport-management-system' },
        ],
    },
    {
        id: 'corporate',
        title: 'Corporate Organisations',
        summary:
            'Offices, multi-branch enterprises and professional institutions modernising visitor reception, staff access and internal workflows.',
        challenges: [
            'Replacing slow paper visitor sign-in books with professional digital check-in',
            'Managing pool vehicles and administrative approvals',
            'Standardising operational reporting across departments',
        ],
        recommendedSolutions: [
            { name: 'SequaPass Visitor Management System', url: '/solutions/visitor-management-system' },
            { name: 'Business Automation', url: '/solutions/business-automation' },
            { name: 'Smart Security Systems', url: '/solutions/smart-security-systems' },
        ],
    },
    {
        id: 'facilities',
        title: 'Commercial Facilities & Estates',
        summary:
            'Business parks, warehouses, residential estates and shared facilities balancing welcoming access with consistent perimeter control.',
        challenges: [
            'Coordinating contractor, delivery and guest arrivals across multiple gates',
            'Maintaining searchable entry records for management reviews',
            'Aligning surveillance cameras and physical access points',
        ],
        recommendedSolutions: [
            { name: 'SequaPass Visitor Management System', url: '/solutions/visitor-management-system' },
            { name: 'Smart Security Systems', url: '/solutions/smart-security-systems' },
        ],
    },
    {
        id: 'security-institutions',
        title: 'Security-Focused Institutions',
        summary:
            'Hospitals, campuses, NGOs and regulated premises requiring reliable access accountability, surveillance visibility and structured records.',
        challenges: [
            'Governing access to restricted zones and sensitive assets',
            'Ensuring accurate records of visitors and service personnel on site',
            'Digitising daily operational checklists and incident logging',
        ],
        recommendedSolutions: [
            { name: 'Smart Security Systems', url: '/solutions/smart-security-systems' },
            { name: 'SequaPass Visitor Management System', url: '/solutions/visitor-management-system' },
            { name: 'Business Automation', url: '/solutions/business-automation' },
        ],
    },
];

export const RESOURCES = [
    {
        slug: 'improving-school-transport-coordination-in-kenya',
        title: 'Four Portals & NFC Tags: How Kenyan Schools Account for Every Child From Boarding to Alighting',
        category: 'School Transport Guide',
        publishedAt: 'November 2026',
        isoDate: '2026-11-12',
        readTime: '5 min read',
        image: '/img/solutions/maya-school-transport-kenya.jpg',
        imageAlt: 'School bus parked on a clean paved Kenyan school campus driveway',
        seoTitle: 'Four Portals & NFC Tags in Kenyan School Transport | SequaFlow',
        seoDescription:
            'How Maya connects School Administrators, Transport Coordinators, Crew and Guardians via NFC wristbands, AI dashcams and route optimisation.',
        excerpt:
            'Why fragmented spreadsheets and informal calls fail school transport teams—and how NFC boarding scans, AI dashcams and four connected portals create a safe journey every day.',
        sections: [
            {
                heading: 'Why school transport needs four connected portals—not just a GPS map',
                paragraphs: [
                    'When a school relies on paper rosters and informal chat groups, knowing where a bus is only solves half the puzzle. Parents still worry whether their child actually boarded the right bus, coordinators struggle to reconcile pickups, and drivers juggle manual checklists.',
                    'Maya connects every stakeholder on one platform: an Administrator Portal for full onboarding and governance, a Transport Coordinator Portal for daily dispatch, a Crew App on Google Play for PIN-verified trips and NFC scans, and a Guardian App sending live route alerts the moment a pupil boards or alights.',
                ],
            },
            {
                heading: 'From the bus to Maya Cloud: NFC tags, AI dashcams & route optimisation',
                paragraphs: [
                    'Inside each bus, a GPS tracker, NFC scanner and AI dashcam with a two-way speaker work together—catching fatigue events, flagging unauthorised passengers onboard and giving dispatch direct audio contact with the driver.',
                    'Each learner wears a simple NFC wristband or bag tag, while the routing engine collects, analyses and optimises stops automatically to protect both student schedules and fuel budgets.',
                ],
            },
            {
                heading: 'Phased modular rollout tailored to your school',
                paragraphs: [
                    'Schools do not have to deploy every module overnight. Select the exact reporting modules your fleet needs—from Student Pick Up and Live Location to Fuel Consumption and Bonnet Opening alerts—and go live smoothly with a dedicated relationship manager.',
                ],
            },
        ],
        relatedSolution: {
            label: 'Explore Maya School Transport Management System',
            url: '/solutions/maya-school-transport-management-system',
        },
    },
    {
        slug: 'controlling-fleet-fuel-expenses-in-east-africa',
        title: 'Is Your Fleet Losing Fuel Without You Knowing? The 9 Metrics Every Fleet Manager Needs',
        category: 'Fleet & Fuel Insights',
        publishedAt: 'November 2026',
        isoDate: '2026-11-05',
        readTime: '6 min read',
        image: '/img/solutions/fleet-fuel-management-kenya.jpg',
        imageAlt: 'Commercial fleet vehicles lined up near a depot fueling bay in East Africa',
        seoTitle: '9 Fleet Fuel Metrics to Stop Siphoning & Leaks in Kenya | SequaFlow',
        seoDescription:
            'Stop fuel theft, unexplained consumption and inaccurate receipts with live fuel levels, drop alerts, bonnet alarms, km/L metrics and purchase-vs-tank reconciliation.',
        excerpt:
            'Fuel disappears in three ways: silent siphoning, unexplained trips and receipts that do not match the tank. Here is how live telemetry protects every litre.',
        sections: [
            {
                heading: 'The three silent leaks draining bus and truck fleets',
                paragraphs: [
                    'Most fleet owners only see fuel problems at month-end when pump bills climb unexpectedly. By then, it is nearly impossible to tell whether the variance came from nighttime siphoning, unexplained idling and detours, or pump receipts that never matched the litres added to the tank.',
                ],
            },
            {
                heading: 'Know every litre: the 9 telemetry metrics that close the gap',
                paragraphs: [
                    'Powered by Maya telemetry, managers track live tank fuel level, exact refuelling timestamps and GPS locations, sudden fuel drops and bonnet-open tamper alerts, litres per trip, km/L efficiency, cost per trip/student/client, driver and route burn benchmarks, and purchase-vs-tank reconciliation.',
                ],
            },
            {
                heading: 'Uniting fuel intelligence with GPS & AI dashcam oversight',
                paragraphs: [
                    'High fuel burn is often tied to route inefficiencies or driver habits. Combining tank telemetry with route optimisation and AI dashcam alerts gives transport directors and finance teams a single, factual control room across school buses, commercial trucks and company vehicles.',
                ],
            },
        ],
        relatedSolution: {
            label: 'Explore Maya Fleet Fuel Management System',
            url: '/solutions/fleet-fuel-management-system',
        },
    },
    {
        slug: 'moving-beyond-paper-visitor-logbooks',
        title: 'Two Portals, One Secure Gate: How SequaPass Modernises Estates & Offices Across Kenya',
        category: 'Visitor Management',
        publishedAt: 'October 2026',
        isoDate: '2026-10-22',
        readTime: '4 min read',
        image: '/img/solutions/sequapass-visitor-management.jpg',
        imageAlt: 'Corporate lobby reception counter with digital tablet visitor check-in kiosk',
        seoTitle: 'SequaPass Dual QR & 6-Digit Estate Visitor Management Kenya | SequaFlow',
        seoDescription:
            'See how SequaPass (on Google Play) pairs a 3-step Tenant Portal with a one-scan Guard Portal, dual QR + 6-digit passes and verified Estate Management oversight.',
        excerpt:
            'Paper gate books create privacy exposure and long queues. Discover how SequaPass pairs a 3-step Tenant Portal with an inclusive QR + 6-digit Guard Portal.',
        sections: [
            {
                heading: 'Why paper gate registers fail modern estates and offices',
                paragraphs: [
                    'An open gate book exposes every prior visitor’s phone number and ID to the next person waiting at the barrier, while security teams waste minutes calling residents manually to verify expected guests.',
                ],
            },
            {
                heading: 'One pass, two ways in: QR codes plus 6-digit codes on Google Play',
                paragraphs: [
                    'Using the SequaPass Tenant Portal on Google Play (com.sequa.sequapass), residents complete a 3-step booking in seconds—importing contacts for 1-day or multi-day group or solo visits. Smartphone visitors scan a QR pass at the gate, while couriers or non-smartphone guests use an inclusive 6-digit PIN.',
                    'Guards verify every detail in one scan—logging transport mode and recording mandatory remarks whenever entry is denied—while Estate Management maintains verified accounts and searchable gate logs.',
                ],
            },
        ],
        relatedSolution: {
            label: 'Explore SequaPass Visitor Management System',
            url: '/solutions/visitor-management-system',
        },
    },
    {
        slug: 'planning-integrated-smart-security-for-commercial-buildings',
        title: 'How to Plan an Integrated Smart Security System for a Commercial Property',
        category: 'Smart Security Guide',
        publishedAt: 'October 2026',
        isoDate: '2026-10-10',
        readTime: '5 min read',
        image: '/img/solutions/smart-security-systems-kenya.jpg',
        imageAlt: 'Commercial glass building entrance with smart biometric reader and dome camera',
        seoTitle: 'Planning Smart Security Systems for Kenyan Buildings | SequaFlow',
        seoDescription:
            'Key site assessment steps before deploying access control, surveillance cameras and remote monitoring on Kenyan commercial properties.',
        excerpt:
            'Choosing security technology starts with site risks, entry flows, power resilience and staffing—not just a hardware catalogue.',
        sections: [
            {
                heading: 'Start with zones, entry flows and operating procedures',
                paragraphs: [
                    'Before selecting cameras or biometric readers, map public lobbies, staff-only corridors, delivery bays and restricted rooms. Define who needs access at different times of day and how visitor exceptions are approved.',
                ],
            },
            {
                heading: 'Account for connectivity and power continuity',
                paragraphs: [
                    'In Kenya, reliable security infrastructure must plan for backup power and stable network links so access logs and monitoring feeds remain dependable when utility power fluctuates.',
                ],
            },
        ],
        relatedSolution: {
            label: 'Explore Smart Security Systems',
            url: '/solutions/smart-security-systems',
        },
    },
];
