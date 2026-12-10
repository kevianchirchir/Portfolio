export default function ParallaxSection({
  id,
  className = "",
  contentClassName = "",
  children,
}) {
  return (
    <section
      id={id}
      data-horizontal-panel
      className={`app-panel relative isolate w-full shrink-0 snap-always snap-start overflow-x-hidden overflow-y-auto ${className}`}
    >
      <div className={`relative z-10 flex min-h-full w-full flex-col ${contentClassName}`}>
        {children}
      </div>
    </section>
  )
}
