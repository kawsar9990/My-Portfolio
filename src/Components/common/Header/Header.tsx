'use client'

import Dekstop from "./DekstopHeader"
import ResponsiveHeader from "./ResponsiveHeader"

export default function Header() {
  return (
    <>
      <div className="hidden lg:block">
        <Dekstop />
      </div>

      <div className="lg:hidden">
        <ResponsiveHeader />
      </div>
    </>
  )
}