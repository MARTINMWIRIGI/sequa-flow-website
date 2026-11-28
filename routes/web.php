<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'home')->name('home');
Route::view('/about', 'about')->name('about');
Route::view('/contact', 'contact')->name('contact');

$solutions = [
    'school-transport-management-system' => [
        'eyebrow' => 'MAYA SCHOOL TRANSPORT',
        'title' => 'School Transport Management System',
        'intro' => 'Bring school transport operations into clearer view. Maya helps schools coordinate transport activities, communicate with parents and manage the daily movement of learners with greater visibility.',
        'audience' => 'Schools, school administrators, transport managers and school bus operators',
        'features' => ['Transport coordination and route visibility', 'Learner transport information and trip oversight', 'Parent communication and journey updates', 'Driver and vehicle operations support', 'Centralised transport information for school teams'],
        'benefits' => ['Improve visibility across daily school transport operations', 'Give school teams a clearer view of transport activity', 'Support more consistent communication with parents and guardians', 'Organise transport information in one management environment'],
        'faqs' => [
            ['q' => 'What is a school transport management system?', 'a' => 'A school transport management system is a digital platform that helps a school organise, monitor and coordinate its transport operations, including vehicles, routes, learner transport information and communication.'],
            ['q' => 'Who is Maya designed for?', 'a' => 'Maya is presented for schools and education institutions that want better oversight and coordination of school transport.'],
            ['q' => 'Can we request a demonstration?', 'a' => 'Yes. Contact Sequa to discuss your school transport requirements and arrange a product conversation.']
        ],
    ],
    'transport-management-system' => [
        'eyebrow' => 'TRANSPORT & FLEET OPERATIONS',
        'title' => 'Transport Management System',
        'intro' => 'Coordinate vehicles, people, journeys and operational information with a more connected approach to transport management. Sequa helps organisations improve visibility across transport activities.',
        'audience' => 'Schools, fleet operators, businesses and organisations managing vehicles',
        'features' => ['Fleet and vehicle information management', 'Operational trip and route visibility', 'Driver and transport activity coordination', 'Digital records and operational reporting', 'Connected fleet and fuel oversight options'],
        'benefits' => ['Make transport information easier to access', 'Support more organised daily fleet operations', 'Improve oversight of vehicle and journey activity', 'Build a clearer operational picture for decision-makers'],
        'faqs' => [
            ['q' => 'What does a transport management system do?', 'a' => 'It helps organisations coordinate transport resources and activities, including vehicles, drivers, routes, journeys and operational records.'],
            ['q' => 'Is this suitable for school transport?', 'a' => 'Yes. Sequa also offers Maya, a school transport management solution designed around the needs of schools and education institutions.'],
            ['q' => 'Can transport and fuel management work together?', 'a' => 'Transport and fuel oversight can be considered together as part of a broader fleet operations approach. Contact Sequa to discuss your requirements.']
        ],
    ],
    'fleet-fuel-management-system' => [
        'eyebrow' => 'FLEET FUEL MANAGEMENT',
        'title' => 'Fleet Fuel Management System',
        'intro' => 'Gain better visibility into fleet fuel activity. A structured fuel management approach helps businesses monitor fuel usage, review transactions and investigate unusual patterns across their vehicles.',
        'audience' => 'Transport companies, logistics operators, school fleets and businesses with vehicles',
        'features' => ['Fuel transaction and consumption visibility', 'Vehicle-level fuel activity review', 'Fuel records and operational reporting', 'Support for identifying unusual usage patterns', 'A clearer view of fleet fuel performance'],
        'benefits' => ['Strengthen accountability around fuel usage', 'Make fuel records easier to review', 'Support better-informed fleet decisions', 'Identify questions and anomalies for timely investigation'],
        'faqs' => [
            ['q' => 'What is a fleet fuel management system?', 'a' => 'It is a system or process for recording, monitoring and analysing fuel use across a fleet to improve visibility, accountability and operational control.'],
            ['q' => 'Which businesses can use fuel management?', 'a' => 'It can be relevant to logistics businesses, transport operators, school fleets, service companies and any organisation operating multiple vehicles.'],
            ['q' => 'Does fuel management guarantee fuel savings?', 'a' => 'No system can guarantee savings. Better records and visibility can, however, help a business identify inefficiencies and make more informed decisions.']
        ],
    ],
    'visitor-management-system' => [
        'eyebrow' => 'SEQUAPASS VISITOR MANAGEMENT',
        'title' => 'Visitor Management System',
        'intro' => 'Replace fragmented visitor books and manual gate processes with a more organised visitor experience. SequaPass supports digital visitor registration, host coordination and controlled entry workflows.',
        'audience' => 'Offices, residential communities, institutions, facilities and managed properties',
        'features' => ['Digital visitor registration workflows', 'Visitor pre-registration and host coordination', 'QR-based visitor verification options', 'Visitor records and entry visibility', 'Structured reception and gate processes'],
        'benefits' => ['Create a more organised visitor arrival process', 'Improve visibility of visitor activity', 'Support consistent entry procedures', 'Make visitor records easier to retrieve and review'],
        'faqs' => [
            ['q' => 'What is a visitor management system?', 'a' => 'A visitor management system digitises the process of registering, approving, verifying and recording people entering a facility.'],
            ['q' => 'Can visitors be pre-registered?', 'a' => 'SequaPass supports visitor pre-registration workflows, subject to the configuration agreed for the organisation.'],
            ['q' => 'Where can a visitor management system be used?', 'a' => 'It can be used in offices, residential communities, schools, institutions and other facilities that need structured visitor processes.']
        ],
    ],
    'smart-security-systems' => [
        'eyebrow' => 'SMART SECURITY & ACCESS',
        'title' => 'Smart Security Systems',
        'intro' => 'Bring security technologies and operational visibility closer together. Sequa supports organisations seeking practical security solutions for access management, monitoring and safer environments.',
        'audience' => 'Homes, businesses, residential communities, schools and institutions',
        'features' => ['Access control and identity verification options', 'CCTV and remote monitoring solutions', 'Visitor and entry management workflows', 'Security system consultation and deployment support', 'Connected security solutions for different environments'],
        'benefits' => ['Support more structured access procedures', 'Improve visibility across key entry points', 'Bring security information into clearer operational focus', 'Plan systems around the needs of each site'],
        'faqs' => [
            ['q' => 'What are smart security systems?', 'a' => 'Smart security systems use connected technologies such as access control, surveillance, alerts and digital records to support the protection and management of a property.'],
            ['q' => 'Can solutions be tailored to a site?', 'a' => 'Security requirements differ by property. Sequa can discuss the site, operating environment and appropriate solution options with you.'],
            ['q' => 'Does Sequa provide consultation?', 'a' => 'Yes. Contact the team to discuss your security requirements and the available consultation and deployment options.']
        ],
    ],
    'business-automation' => [
        'eyebrow' => 'CONNECTED BUSINESS SOLUTIONS',
        'title' => 'Business Automation & Smart Solutions',
        'intro' => 'Reduce disconnected processes and make everyday operations easier to manage. Sequa explores practical digital systems that connect information, people and workflows across homes and businesses.',
        'audience' => 'SMEs, institutions, property managers and growing organisations',
        'features' => ['Digital workflow and process improvement', 'Connected monitoring and operational visibility', 'Business-specific system configuration', 'Integration planning across relevant solutions', 'Implementation guidance and user support'],
        'benefits' => ['Make routine processes more organised', 'Reduce reliance on scattered manual records', 'Improve access to useful operational information', 'Create a foundation for connected services'],
        'faqs' => [
            ['q' => 'What is business automation?', 'a' => 'Business automation uses digital tools and defined workflows to make repeatable business processes more consistent, visible and manageable.'],
            ['q' => 'Can Sequa recommend a solution for our business?', 'a' => 'Yes. Share your operational challenge and the team can discuss suitable solution options.'],
            ['q' => 'Do we need to replace all our existing systems?', 'a' => 'Not necessarily. The starting point is to understand your current processes and identify practical improvements and integration requirements.']
        ],
    ],
];

foreach ($solutions as $slug => $solution) {
    Route::get('/' . $slug, fn () => view('solution', compact('solution')))->name('solution.' . str_replace('-', '.', $slug));
}

Route::view('/solutions', 'solutions')->name('solutions');
Route::view('/platforms', 'platforms')->name('platforms');
Route::view('/partners', 'partners')->name('partners');

// Preserve legacy public URLs while consolidating the new information architecture.
Route::redirect('/services', '/solutions', 301);
Route::redirect('/products', '/platforms', 301);
Route::get('/sitemap.xml', fn () => response()->view('sitemap')->header('Content-Type', 'application/xml'));

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
