"use client"

export function MeshBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-background" />

      {/* Mesh orbs */}
      <div
        className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, hsl(215, 80%, 55%) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, hsl(280, 60%, 55%) 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-[40%] right-[20%] w-[40%] h-[40%] rounded-full opacity-15 blur-[100px]"
        style={{ background: "radial-gradient(circle, hsl(170, 60%, 50%) 0%, transparent 70%)" }}
      />
    </div>
  )
}
