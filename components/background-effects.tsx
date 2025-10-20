"use client"

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5" />
    </div>
  )
}
