import { redirect } from "next/navigation";

export default function CourseRegistrationTypoRedirect() {
  redirect("/registration/courses");
}
