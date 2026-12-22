import ProjectPage from '../../components/ProjectPage';

// Add the repository link here
const github = '';

const project = {
  "name": "Filmology",
  "subtitle": "Movie Discovery App",
  "about": "A dynamic movie discovery app that consumes external REST APIs, with BLoC state management and structured navigation.",
  "features": [
    [
      "State Management",
      "Predictable state handling with BLoC."
    ],
    [
      "Trailer Playback",
      "Movie detail screens with in-app trailers."
    ],
    [
      "Loading Experience",
      "Shimmer loading effects."
    ],
    [
      "Responsive UI",
      "Adaptive layouts with Flutter ScreenUtil."
    ]
  ],
  "shots": [
    [
      "/ayla/filmology.jpg",
      "Discovery, Details and Trailer"
    ]
  ]
};

export default function Page() {
  return <ProjectPage {...project} github={github} />;
}
