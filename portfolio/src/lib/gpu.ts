let answer: boolean | undefined

/**
 * True when the browser can draw WebGL on real graphics hardware.
 * Software rendering would make the page stutter, so those visitors get the still version.
 */
export function hasGpu() {
  if (answer !== undefined) return answer
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    const info = gl?.getExtension('WEBGL_debug_renderer_info')
    const name = String(gl?.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
    answer = !!gl && !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    answer = false
  }
  return answer
}
