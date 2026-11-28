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
            'Monitor. Manage. Keep Our Children Safe. Total visibility across your school bus fleet with Bus Live Location, Student Pick Up Reports, Dashcam Reports, Fuel Analytics, and Sequa Geotag.',
        heroEyebrow: 'Smart Solutions for School Transport & Student Safety',
        heroHeadline: 'Monitor. Manage. Keep Our Children Safe.',
        heroSubtext:
            'Total visibility across your school bus fleet—combining real-time tracking, student pick-up reports, cabin dashcam monitoring, fleet fuel analytics, driver accountability and Sequa Geotag trip protection.',
        cardSummary:
            'Real-time bus location, student pick-up updates, cabin dashcam visibility, optimum routing, fuel analytics and Sequa Geotag trip safety.',
        cardBenefit: 'Total visibility across your school bus fleet',
        image: '/img/solutions/maya-school-transport-kenya.jpg',
        imageAlt: 'School bus arriving safely along a sunlit paved campus driveway at a Kenyan school',
        problemTitle: 'Why manual school transport coordination breaks down',
        problemText:
            'Managing school buses with paper rosters, manual fuel logs and informal phone calls leaves blind spots around boarding verification, late departures, fuel wastage, bonnet tampering and off-campus school trips.',
        solutionTitle: 'Total visibility across your school bus fleet',
        solutionText:
            'Maya connects real-time student safety tracking with fleet efficiency and driver accountability—giving administrators, transport managers and parents clear visibility throughout every morning run, afternoon run and school trip.',
        capabilities: [
            {
                title: 'Bus Live Location',
                description:
                    'Track exact vehicle positions on a live map throughout morning and afternoon runs.',
            },
            {
                title: 'Student Pick Up Reports',
                description:
                    'Receive instant status updates (Picked, On Route) to confirm every student boards and alights safely.',
            },
            {
                title: 'Passengers Onboard / Dashcam Reports',
                description:
                    'Verify cabin occupancy and monitor interior bus activity with integrated visual reporting.',
            },
            {
                title: 'Fuel Consumption Analytics',
                description:
                    'Monitor fuel usage across the fleet to curb wastage and control operating costs.',
            },
            {
                title: 'Optimum Routing & Start Engine Reports',
                description:
                    'Analyze and refine bus routes to reduce transit times while ensuring punctual departures with automated engine-start logs.',
            },
            {
                title: 'Bonnet Opening & Driver Wellness Reports',
                description:
                    'Prevent unauthorized access, tampering, or fuel/part theft with instant hood-opening alerts and track driver readiness (OK) before and during trips.',
            },
        ],
        stakeholders: [
            {
                role: 'School Administrators',
                benefit: '99.9% system uptime guarantee, central oversight and a dedicated relationship manager.',
            },
            {
                role: 'Transport Coordinators',
                benefit: 'Optimum routing, automated engine-start time logs, fuel analytics and bonnet-opening security alerts.',
            },
            {
                role: 'Parents and Guardians',
                benefit: 'Instant Student Pick Up updates (Picked, On Route) plus Sequa Geotag traceability on school trips.',
            },
            {
                role: 'Drivers and Attendants',
                benefit: 'Clear route plans, driver wellness tracking and structured passenger boarding confirmation.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Map existing routes, buses and rosters',
                description: 'Document your school routes, buses, pick-up zones and student transport lists with your dedicated relationship manager.',
            },
            {
                step: '02',
                title: 'Install tracking, dashcam & telemetry units',
                description: 'Deploy live GPS location, bonnet-opening sensors, engine-start logging, cabin dashcams and optional Sequa Geotags.',
            },
            {
                step: '03',
                title: 'Customize with in-house developers',
                description: 'Configure user roles for administrators, coordinators, drivers and parents—and adapt features as your school grows.',
            },
            {
                step: '04',
                title: 'Monitor daily safety & fleet efficiency',
                description: 'Review live bus locations, pick-up confirmations, wellness reports and fuel analytics every school day.',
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
                q: 'What is Maya School Transport Management System?',
                a: 'Maya is Sequa Ltd’s flagship platform delivering total visibility across school bus fleets—combining Bus Live Location, Student Pick Up Reports, Passengers Onboard / Dashcam Reports, Fuel Consumption Analytics, Optimum Routing, Engine Start Time, Bonnet Opening and Driver Wellness reporting.',
            },
            {
                q: 'What is Sequa Geotag and how does it support school trips?',
                a: 'Sequa Geotag is a compact wearable/clip-on tracker for field trips, extracurricular excursions and private family vehicles. Teachers, chaperones and parents can quickly locate a child if they separate from the group, and private car owners can pair it with a dashcam.',
            },
            {
                q: 'What support and reliability does Sequa Ltd provide?',
                a: 'Sequa Ltd backs Maya with a 99.9% System Uptime Guarantee, an assigned Dedicated Relationship Manager, and In-House Developer Expertise to customize and scale the platform as your school grows.',
            },
            {
                q: 'How do we arrange a demonstration for our school?',
                a: 'Call or WhatsApp us on 0141 927 800 (or 0141 927 796 / 0141 927 798), email sales@sequaflow.com, or visit our offices at Jacaranda Plaza (Ruiru) or Elroy Hub (Kiambu Road).',
            },
        ],
        relatedSlugs: ['transport-management-system', 'fleet-management-system', 'fleet-fuel-management-system'],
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
    },
    {
        slug: 'fleet-fuel-management-system',
        url: '/solutions/fleet-fuel-management-system',
        shortName: 'Fleet Fuel Management',
        name: 'Fleet Fuel Management System',
        featured: true,
        category: 'Fuel Monitoring & Cost Control',
        seoTitle: 'Fleet Fuel Management System Kenya | Fuel Monitoring | SequaFlow',
        seoDescription:
            'Know where your fleet fuel goes. Improve fuel accountability, monitor consumption patterns and strengthen cost control with SequaFlow in Kenya.',
        heroEyebrow: 'Featured Fleet Cost Solution',
        heroHeadline: 'Know where your fleet fuel goes. Take control of your operating costs.',
        heroSubtext:
            'Fuel is one of the largest operating expenses for Kenyan fleets. SequaFlow helps you replace guesswork and paper receipts with structured fuel records, anomaly visibility and stronger accountability.',
        cardSummary:
            'Structured fuel transaction monitoring, consumption comparisons and exception visibility to strengthen cost control.',
        cardBenefit: 'Fuel accountability and informed cost management',
        image: '/img/solutions/fleet-fuel-management-kenya.jpg',
        imageAlt: 'Commercial fleet vans and cargo trucks parked beside an organised fueling bay at a Kenyan logistics depot',
        problemTitle: 'Uncontrolled fuel expenses erode fleet margins quietly',
        problemText:
            'Across transport, logistics and institutional fleets, paper receipts and manual fuel logs make it difficult to verify whether fuel purchases match actual distance covered, routes assigned or expected vehicle consumption. Without reliable records, irregularities often go unnoticed until budgets are already overspent.',
        solutionTitle: 'Structured fuel visibility from pump to management report',
        solutionText:
            'SequaFlow’s Fleet Fuel Management System helps organisations capture fuel activity consistently, link fills to specific vehicles and drivers, compare consumption patterns against operational context and surface unusual patterns for management review.',
        capabilities: [
            {
                title: 'Centralised fuel transaction records',
                description:
                    'Log fuel purchases by vehicle, driver, odometer reading and date in a consistent digital format.',
            },
            {
                title: 'Consumption pattern tracking',
                description:
                    'Compare fuel usage across vehicles, routes and time periods within your own operating baseline.',
            },
            {
                title: 'Unusual consumption flagging',
                description:
                    'Surface unexpected spikes or discrepancies between fuel issued and recorded operational activity where supported.',
            },
            {
                title: 'Odometer and route context',
                description:
                    'Review fuel entries alongside vehicle assignments and trip records so managers see the full picture.',
            },
            {
                title: 'Driver and vehicle accountability',
                description:
                    'Establish clear authorisation and supporting-evidence workflows for every refuelling event.',
            },
            {
                title: 'Cost allocation and reporting',
                description:
                    'Break down fuel expenditure by vehicle, department or route to support budgeting and management decisions.',
            },
        ],
        stakeholders: [
            {
                role: 'Fleet & Logistics Directors',
                benefit: 'Clearer visibility into where fuel budgets go and which routes or assets require attention.',
            },
            {
                role: 'Finance & Audit Teams',
                benefit: 'Consistent digital trails replacing loose receipts and manual reconciliation.',
            },
            {
                role: 'Operations Supervisors',
                benefit: 'Practical baseline data to investigate unusual consumption promptly.',
            },
            {
                role: 'Drivers & Fuel Clerks',
                benefit: 'Clear, standardised recording rules at every refuelling point.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Define your refuelling workflow',
                description: 'Map how fuel is currently authorised, purchased and recorded across depots or stations.',
            },
            {
                step: '02',
                title: 'Standardise data capture',
                description: 'Link vehicles, drivers, odometer inputs and any supported fuel sensor or card feeds.',
            },
            {
                step: '03',
                title: 'Establish consumption baselines',
                description: 'Track vehicle-by-vehicle fuel patterns across real operating routes and loads.',
            },
            {
                step: '04',
                title: 'Review exceptions consistently',
                description: 'Equip managers with structured reports to investigate anomalies and guide cost decisions.',
            },
        ],
        industries: [
            'Commercial logistics and haulage companies',
            'Distribution and FMCG delivery fleets',
            'Passenger transport and coach operators',
            'Schools, NGOs and corporate vehicle fleets',
        ],
        faqs: [
            {
                q: 'What is a fleet fuel management system?',
                a: 'It is a software and operational workflow that records, organises and analyses fuel transactions and vehicle consumption so managers can maintain accountability and investigate anomalies.',
            },
            {
                q: 'Does SequaFlow guarantee a specific percentage of fuel savings?',
                a: 'No honest provider can promise a fixed saving in advance. Savings depend on your fleet condition, routes, driving practices and management follow-through. SequaFlow gives you the visibility needed to make informed decisions.',
            },
            {
                q: 'Can it identify unusual fuel consumption patterns?',
                a: 'Yes, where fuel logs, odometer entries or supported monitoring integrations are maintained consistently, managers can review variances against normal vehicle baselines.',
            },
            {
                q: 'How is fuel data captured?',
                a: 'Depending on your setup, data can be entered through structured driver/clerk workflows, fuel station records or compatible vehicle telemetry integrations discussed during consultation.',
            },
        ],
        relatedSlugs: ['fleet-management-system', 'transport-management-system', 'business-automation'],
    },
    {
        slug: 'visitor-management-system',
        url: '/solutions/visitor-management-system',
        shortName: 'SequaPass Visitor Management',
        name: 'SequaPass Visitor Management System',
        featured: false,
        category: 'Digital Access & Reception',
        seoTitle: 'SequaPass Visitor Management System Kenya | SequaFlow',
        seoDescription:
            'Replace paper gate logbooks with SequaPass by SequaFlow. Organise visitor registration, host coordination and entry records across Kenya.',
        heroEyebrow: 'Digital Reception & Gate Control',
        heroHeadline: 'Replace paper visitor logbooks with organised digital access.',
        heroSubtext:
            'SequaPass helps corporate offices, residential estates, schools and institutions manage visitor registration, host notifications and entry records cleanly.',
        cardSummary:
            'Structured digital visitor check-in, pre-registration, QR verification and searchable access logs.',
        cardBenefit: 'Faster check-in and accurate visitor oversight',
        image: '/img/solutions/sequapass-visitor-management.jpg',
        imageAlt: 'Modern corporate office reception desk with a digital tablet visitor check-in kiosk and glass security turnstiles',
        problemTitle: 'Paper gate books leave security gaps and slow down reception',
        problemText:
            'Handwritten visitor books are often illegible, easy to bypass and impossible to search quickly during an audit or emergency. Meanwhile, security guards and receptionists waste time calling hosts manually to confirm whether a guest is expected.',
        solutionTitle: 'A structured workflow from invitation to check-out',
        solutionText:
            'SequaPass standardises how guests are pre-registered, verified on arrival and recorded on departure. Hosts know when visitors arrive, and authorised teams maintain accurate, searchable visitor logs.',
        capabilities: [
            {
                title: 'Digital visitor check-in',
                description: 'Capture visitor details consistently at reception desks or security gates without messy paper books.',
            },
            {
                title: 'Pre-registration and QR passes',
                description: 'Allow hosts to pre-register expected guests and issue verification codes where configured.',
            },
            {
                title: 'Host arrival notifications',
                description: 'Alert staff or residents promptly when their visitor checks in at the gate or lobby.',
            },
            {
                title: 'On-site visibility',
                description: 'See who is currently signed in across entrances for better operational and safety oversight.',
            },
            {
                title: 'Searchable visit history',
                description: 'Retrieve historical visitor records quickly for authorised security reviews.',
            },
            {
                title: 'Role-based data access',
                description: 'Restrict sensitive visitor information to authorised personnel in line with privacy policies.',
            },
        ],
        stakeholders: [
            {
                role: 'Security & Gate Teams',
                benefit: 'Faster verification of expected guests and clear check-in/check-out records.',
            },
            {
                role: 'Reception & Front Desk',
                benefit: 'A calm, professional welcome experience with automated host notifications.',
            },
            {
                role: 'Facility & Estate Managers',
                benefit: 'Consistent entry oversight across multiple gates or tenant floors.',
            },
            {
                role: 'Visitors',
                benefit: 'Smooth arrival without repeated manual form filling.',
            },
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Review entry policies',
                description: 'Define what visitor details are required and who can approve entry.',
            },
            {
                step: '02',
                title: 'Configure check-in points',
                description: 'Set up reception or gate workflows for walk-in and pre-registered guests.',
            },
            {
                step: '03',
                title: 'Connect host directories',
                description: 'Enable notifications to office staff, school departments or estate residents.',
            },
            {
                step: '04',
                title: 'Track and audit cleanly',
                description: 'Maintain structured visit logs with defined retention controls.',
            },
        ],
        industries: [
            'Corporate offices and commercial towers',
            'Residential estates and gated communities',
            'Schools, colleges and hospitals',
            'Industrial facilities and warehouses',
        ],
        faqs: [
            {
                q: 'What is SequaPass Visitor Management System?',
                a: 'SequaPass is SequaFlow’s digital visitor management platform for registering visitors, coordinating host approvals and maintaining structured entry records.',
            },
            {
                q: 'Can SequaPass work for both corporate offices and residential estates?',
                a: 'Yes. Check-in fields, pre-registration workflows and host notification rules are configured around the property’s operating procedures.',
            },
            {
                q: 'How does SequaPass handle visitor privacy?',
                a: 'We encourage collecting only necessary visitor fields, restricting access to authorised personnel and setting clear record retention policies.',
            },
        ],
        relatedSlugs: ['smart-security-systems', 'maya-school-transport-management-system', 'business-automation'],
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
        title: 'How Kenyan Schools Can Bring Structure to Daily School Transport Coordination',
        category: 'School Transport Guide',
        publishedAt: 'November 2026',
        isoDate: '2026-11-12',
        readTime: '5 min read',
        image: '/img/solutions/maya-school-transport-kenya.jpg',
        imageAlt: 'School bus parked on a clean paved Kenyan school campus driveway',
        seoTitle: 'School Transport Coordination Guide for Kenyan Schools | SequaFlow',
        seoDescription:
            'A practical guide for Kenyan school administrators on organising routes, learner rosters, driver workflows and parent communication.',
        excerpt:
            'Why fragmented spreadsheets and informal messaging groups create daily friction for school transport teams—and how a structured digital rollout solves it.',
        sections: [
            {
                heading: 'Why school transport becomes harder as enrolment grows',
                paragraphs: [
                    'When a school operates two or three buses, transport coordinators can often rely on memory and direct phone calls. Once routes expand across neighbourhoods, afternoon clubs and mid-term address changes, informal coordination breaks down quickly.',
                    'Parents want clarity on pick-up schedules and any unexpected delays. Drivers and bus attendants need accurate, up-to-date boarding lists before leaving the gate. School leadership needs confidence that transport records match what happens on the road.',
                ],
            },
            {
                heading: 'Four steps before adopting school transport software',
                paragraphs: [
                    'Start by auditing your existing routes and learner transport lists. Ensure every student assigned to transport has verified guardian contact details and a clear pick-up/drop-off zone.',
                    'Next, define role boundaries: decide what school administrators, route coordinators, drivers and parents should see and update. Clear permissions keep data accurate and protect family privacy.',
                ],
            },
            {
                heading: 'Planning a phased rollout with Maya',
                paragraphs: [
                    'Rather than switching every workflow overnight, schools often introduce Maya alongside an initial set of routes, train drivers and coordinators on daily routines and onboard parents with clear guidance.',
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
        title: 'Taking Control of Fleet Fuel Accountability: A Practical Framework for Fleet Managers',
        category: 'Fleet & Fuel Insights',
        publishedAt: 'November 2026',
        isoDate: '2026-11-05',
        readTime: '6 min read',
        image: '/img/solutions/fleet-fuel-management-kenya.jpg',
        imageAlt: 'Commercial fleet vehicles lined up near a depot fueling bay in East Africa',
        seoTitle: 'Fleet Fuel Accountability Framework for Kenya | SequaFlow',
        seoDescription:
            'Learn how Kenyan fleet managers can standardise fuel records, compare consumption patterns and investigate unusual variances effectively.',
        excerpt:
            'Fuel is one of the largest controllable costs in commercial transport. Here is how structured record-keeping turns raw fuel receipts into actionable oversight.',
        sections: [
            {
                heading: 'The hidden cost of disconnected fuel logs',
                paragraphs: [
                    'When fuel purchases are tracked only through end-of-month receipts or isolated spreadsheets, managers discover overspending weeks after the trips occurred. Without odometer context or route history, it is nearly impossible to separate legitimate route demands from inefficiency or misuse.',
                ],
            },
            {
                heading: 'Establishing reliable vehicle consumption baselines',
                paragraphs: [
                    'Effective fuel monitoring starts with consistent inputs: vehicle ID, driver assignment, date, litres issued, cost and verified odometer reading. Over several weeks, this establishes a realistic baseline for each vehicle class and route profile.',
                    'Once a baseline exists, unexpected consumption spikes stand out immediately for supervisory review—without accusing drivers unfairly or relying on guesswork.',
                ],
            },
            {
                heading: 'Connecting fuel oversight with fleet management',
                paragraphs: [
                    'High fuel use is not always a fuel-theft issue; overdue servicing, tyre condition, heavy idling and route congestion all contribute. Reviewing fuel alongside maintenance and utilisation gives fleet leaders a complete operating picture.',
                ],
            },
        ],
        relatedSolution: {
            label: 'Explore Fleet Fuel Management System',
            url: '/solutions/fleet-fuel-management-system',
        },
    },
    {
        slug: 'moving-beyond-paper-visitor-logbooks',
        title: 'Why Kenyan Offices and Estates Are Replacing Paper Visitor Logbooks',
        category: 'Visitor Management',
        publishedAt: 'October 2026',
        isoDate: '2026-10-22',
        readTime: '4 min read',
        image: '/img/solutions/sequapass-visitor-management.jpg',
        imageAlt: 'Corporate lobby reception counter with digital tablet visitor check-in kiosk',
        seoTitle: 'Digital Visitor Management vs Paper Logbooks in Kenya | SequaFlow',
        seoDescription:
            'Discover why workplaces, residential estates and institutions in Kenya are adopting digital visitor management systems like SequaPass.',
        excerpt:
            'Paper gate books create privacy exposure, illegible records and front-desk bottlenecks. Digital visitor management fixes all three.',
        sections: [
            {
                heading: 'What goes wrong with traditional paper registers',
                paragraphs: [
                    'Anyone waiting at a reception desk or estate gate can glance down an open paper book and read the names, phone numbers and ID details of earlier visitors. Meanwhile, illegible handwriting makes audit searches slow and unreliable.',
                ],
            },
            {
                heading: 'Improving arrival speed and host coordination',
                paragraphs: [
                    'With pre-registration and instant host notifications, security teams know who is expected before the guest reaches the barrier. Visitors check in quickly, hosts are notified automatically and management gains an accurate real-time view of who is on site.',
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
