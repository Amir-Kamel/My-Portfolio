import {
  FaBuilding,
  FaHandshake,
  FaHardHat,
  FaPlaneDeparture,
  FaProjectDiagram,
} from 'react-icons/fa';
import nova from '../assets/nova.png';
import hotel from '../assets/hotel.png';
import staticGenerators from '../assets/staticGenerators.png';

// A project shows its `image` when it has one, otherwise a banner with its `icon`.
const projectData = [
  {
    title: "NOVA Creative Suite",
    tag: "Flask, React, AI models",
    image: nova,
    description: [
      "Live AI platform with 170+ image, video, audio and 3D models, built in a team of 10 at Singularity.",
      "Built the Workflow Orchestrator, a visual canvas that connects AI steps as nodes.",
      "Connected the AI models, plans and payment gateways, and deployed it on Google Cloud Run."
    ],
    live: "https://novacreativesuite.com",
    liveLabel: "Visit Website"
  },
  {
    title: "Travel and Expense Management",
    tag: "Odoo",
    icon: FaPlaneDeparture,
    description: [
      "Full cycle from travel request to approvals, booking, budget release and expense claims.",
      "Per diem calculation, alerts at each step and actions restricted by role."
    ]
  },
  {
    title: "Customer Success Management",
    tag: "Odoo",
    icon: FaHandshake,
    description: [
      "Connects CRM opportunities to Customer Success through a three-step approval.",
      "Customer and activity types, blocker tracking, and email and in-app alerts."
    ]
  },
  {
    title: "Construction, Cheques and Collections",
    tag: "Odoo",
    icon: FaHardHat,
    description: [
      "Job costing, material requests with partial deliveries and backorders, and document expiry reminders.",
      "Instalment plans, cheque dashboards, returned cheques and customer statements."
    ]
  },
  {
    title: "Real Estate Sales Cycle",
    tag: "Odoo",
    icon: FaBuilding,
    description: [
      "Flow from expression of interest to reservation to contract.",
      "Includes payments, refunds, cancellations and broker sales."
    ]
  },
  {
    title: "CRM to Project Delivery",
    tag: "Odoo",
    icon: FaProjectDiagram,
    description: [
      "Stage requirements and project creation from CRM opportunities.",
      "Contract man-day tracking and milestone timelines on the project dashboard."
    ]
  },
  {
    title: "Hotels Reservation System",
    tag: "ITI Graduation Project: Django, React, PostgreSQL",
    image: hotel,
    description: [
      "Full-stack booking platform for multiple hotels with Admin, Hotel Owner, and User roles.",
      "Room management, authentication, and booking via Django REST API.",
      "Responsive frontend built using React and Bootstrap."
    ],
    live: "https://hotels-reservation-system-ui.vercel.app/",
    github: "https://github.com/Amir-Kamel/Hotels_Reservation_System_API"
  },
  {
    title: "Smart Generators Website",
    tag: "Freelance: HTML, CSS, JavaScript, Bootstrap",
    image: staticGenerators,
    description: [
      "Freelance project for Smart Generators Company.",
      "Responsive static website showcasing products, services, and contact information."
    ],
    live: "https://static-web-pages-freelance-generators-company.vercel.app/",
    github: "https://github.com/Amir-Kamel/StaticWebPages_Freelance_GeneratorsCompany"
  }
];

export default projectData;
