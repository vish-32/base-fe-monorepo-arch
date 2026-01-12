/**
 * Class Name Utility
 * 
 * Combines class names conditionally, filtering out falsy values.
 * Useful for dynamic className generation in React components.
 * 
 * @param classes - Array of class names or conditional values
 * @returns Combined class name string
 * 
 * @example
 * ```ts
 * cn('btn', isActive && 'btn--active', className)
 * // Returns: "btn btn--active my-class"
 * ```
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
