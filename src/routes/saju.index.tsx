import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/saju/")({
  beforeLoad: () => {
    throw redirect({ to: "/saju/input" });
  },
});
