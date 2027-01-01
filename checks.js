// Line-based hints only. Never evaluate the submitted text.
function inspectCode(source, language) {
  const python = language === 'Python'
  const rules = python ? [
    [/^(if|elif|while|for|def|class|else|try|except|finally)\b(?!.*:).*[^:,({[\\]$/, 'Block headers need a colon before the indented body.', s => s + ':'],
    [/^(if|while|elif)\s+\w+\s*=[^=]/, 'Use == to compare values.', s => s.replace('=', '==')],
    [/^except\s*:/, 'Catch the specific exception you expect so unrelated errors stay visible.'],
    [/^def .*?=\s*(\[\]|\{\})/, 'Mutable defaults are shared across calls. Default to None and initialize inside the function.'],
    [/NameError:/, 'Check spelling and confirm the name was assigned or imported in this scope.'],
    [/IndexError:/, 'Check the sequence length before indexing. For an empty sequence, handle the empty case first.'],
    [/ZeroDivisionError:/, 'Check the denominator and decide what result makes sense when it is zero.']
  ] : [
    [/^(if|while)\s*\(\s*\w+\s*=[^=]/, 'This condition assigns a value. If you meant comparison, use ===.', s => s.replace('=', '===')],
    [/^(if|while)\s*\(.*?[^!=]==[^=]/, 'Loose equality converts types. Use strict equality if types should match.', s => s.replace(/([^!=])==(?!=)/, '$1===')],
    [/^var\s/, 'Consider let for block scope or const if the binding never changes.'],
    [/Cannot read properties of (undefined|null)/, 'Check where the value is initialized. Guard missing data before accessing properties.'],
    [/ReferenceError:/, 'Check the variable name, imports and block scope before using this identifier.'],
    [/is not a function/, 'Check the export and inspect the value with typeof before calling it.']
  ]
  const notes = []
  const code = source.split('\n').map((line, i) => {
    let body = line.trim()
    if (!body || body.startsWith(python ? '#' : '//')) return line
    for (const [pattern, tip, fix] of rules) {
      if (!pattern.test(body)) continue
      notes.push('Line ' + (i+1) + ' · ' + tip)
      if (fix && !body.includes(python ? '#' : '//')) body = fix(body)
    }
    return body === line.trim() ? line : line.match(/^\s*/)[0] + body
  }).join('\n')
  return {notes, code}
}
if (typeof module !== 'undefined') module.exports = inspectCode
