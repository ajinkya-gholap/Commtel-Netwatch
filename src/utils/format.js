// Builds a className string from a base class plus an object of
// modifier-class -> boolean. Skips falsy modifiers, joins the rest with a
// single space. Used everywhere instead of string concatenation in JSX.
//
// classes('card', { 'card--selected': true, 'card--offline': false })
// => "card card--selected"
export function classes(base, modifiers = {}) {
  const active = Object.entries(modifiers)
    .filter(([, isOn]) => Boolean(isOn))
    .map(([className]) => className)

  return [base, ...active].join(' ')
}

// Pluralises a simple count-driven word. Only used for small inline
// ternary-style JSX choices (e.g. "1 alert" vs "2 alerts").
export function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural
}
