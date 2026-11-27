import { useCallback } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function useTilt(strength = 10) {
  const reduced = useReducedMotion()
  const pitch = useMotionValue(0)
  const yaw = useMotionValue(0)
  const shineX = useMotionValue('50%')
  const shineY = useMotionValue('50%')
  const rotateX = useSpring(pitch, { stiffness: 160, damping: 22 })
  const rotateY = useSpring(yaw, { stiffness: 160, damping: 22 })

  const aim = useCallback((x, y) => {
    if (reduced) return
    yaw.set(x * strength)
    pitch.set(-y * strength)
    shineX.set(`${50 + x * 40}%`)
    shineY.set(`${50 + y * 40}%`)
  }, [reduced, yaw, pitch, shineX, shineY])

  return {
    aim,
    style: { rotateX, rotateY, transformPerspective: 900, '--shine-x': shineX, '--shine-y': shineY },
    handlers: {
      onPointerMove(event) {
        if (event.pointerType === 'touch') return
        const bounds = event.currentTarget.getBoundingClientRect()
        aim((event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1)
      },
      onPointerLeave: () => aim(0, 0),
    },
  }
}
