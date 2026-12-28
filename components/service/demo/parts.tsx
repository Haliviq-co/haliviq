export const Ic = ({ n }: { n: string }) => <i className={`ti ti-${n}`} />
export const Tap = ({ x }: { x?: string }) => <span className="ld-tap" style={x ? { right: x } : undefined} />
