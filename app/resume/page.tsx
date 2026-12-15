
"use client"

import dynamic from "next/dynamic"

const ResumeViewer = dynamic(
  () => import("@/components/ui/ResumeViewer"),
  {
    ssr: false,
    loading: () => (
      <section className="mx-auto flex min-h-[60vh] w-full max-w-2xl items-center justify-center px-4">
        <span className="text-[12px] text-muted-foreground">
          Preparing resume...
        </span>
      </section>
    ),
  }
)

const ResumePage = () => {
  return <ResumeViewer />
}

export default ResumePage
