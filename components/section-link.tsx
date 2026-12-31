"use client"

/**
 * Link to a section of the home page, e.g. "/#projects".
 * The Next.js <Link> adds to the old section after a visit to /#contact, which gives /#contact#projects.
 */
export function SectionLink({ href, onClick, ...props }: React.ComponentProps<"a"> & { href: string }) {
  return (
    <a
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e)
        const [path, id] = href.split("#")
        const section = window.location.pathname === path ? document.getElementById(id) : null
        // on other pages, or to open a new tab, the browser follows the link itself
        if (!section || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        if (window.location.hash !== `#${id}`) window.history.pushState(null, "", href)
        section.scrollIntoView()
      }}
    />
  )
}
