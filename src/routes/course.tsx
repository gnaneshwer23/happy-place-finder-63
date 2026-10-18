import { createFileRoute, redirect } from "@tanstack/react-router";

/** Quiet alias — the canonical Learn page is /learn. */
export const Route = createFileRoute("/course")({
  beforeLoad: () => {
    throw redirect({ to: "/learn" });
  },
  head: () => ({
    meta: [
      { title: "Course alias — waitlist lives on Learn" },
      {
        name: "description",
        content:
          "This path redirects to /learn. A DrJadav course is not live; join the waitlist there. No price or start date.",
      },
      { property: "og:title", content: "Course alias — waitlist lives on Learn" },
      {
        property: "og:description",
        content: "Redirects to the Learn waitlist. No live academy, prices, or dates.",
      },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/course.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/course.jpg" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/course" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/learn" }],
  }),
  component: function CourseAlias() {
    return null;
  },
});
