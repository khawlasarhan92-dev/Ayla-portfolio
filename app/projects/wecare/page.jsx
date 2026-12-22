import ProjectPage from '../../components/ProjectPage';

// Add the repository link here
const github = 'https://github.com/aylasrhan/wecare-app';
const backend = 'https://github.com/aylasrhan/HealthNexus';

const project = {
  "name": "WeCare",
  "subtitle": "Healthcare Mobile App & Web Dashboards",
  "about": "A healthcare application with a Flutter mobile app for patients and doctors and a Laravel web portal for administrators, doctors and receptionists, with an Arabic RTL interface, integrated with a Laravel RESTful backend and MySQL database.",
  "features": [
    [
      "Real-Time Consultations",
      "Audio and video consultations using the ZEGOCLOUD SDK."
    ],
    [
      "Appointment Booking",
      "End-to-end appointment booking workflows."
    ],
    [
      "Role-Based Interfaces",
      "Dedicated screens for patients, doctors, administrators and receptionists."
    ],
    [
      "Backend Integration",
      "RESTful APIs built on Laravel with MySQL."
    ]
  ],
  "shots": [
    [
      "/ayla/mobile.jpg",
      "Mobile App"
    ],
    [
      "/ayla/auth.jpg",
      "Web Authentication"
    ],
    [
      "/ayla/doctor.jpg",
      "Doctor Dashboard"
    ],
    [
      "/ayla/admin.jpg",
      "Administrator Dashboard"
    ]
  ]
};

export default function Page() {
  return <ProjectPage {...project} github={github} backend={backend} />;
}
