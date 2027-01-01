const get = id => document.getElementById(id)
const input = get('input'), lang = get('lang'), output = get('output')
let revision = 0
function show(text, ready = false) {
  output.textContent = text
  get('copy').disabled = !ready
  get('copy').textContent = 'Copy review'
}
function reset() {
  revision++
  show('Run a check to see explanations and suggested edits here.')
}
input.oninput = lang.onchange = reset
get('example').onclick = () => {
  input.value = lang.value === 'Python'
    ? 'score = 10\nif score = 10\n    print("Perfect!")'
    : 'const score = 10;\nif (score = 10) {\n  console.log("Perfect!");\n}'
  reset()
}
get('example').click()
get('run').onclick = () => {
  revision++
  if (!input.value.trim()) return show('Enter some code first.')
  const {notes, code} = inspectCode(input.value, lang.value)
  show((notes.join('\n\n') || 'No rule matched. This does not guarantee correct code.') +
    (code === input.value ? '' : '\n\nSuggested revision\n\n' + code), true)
}
get('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(output.textContent)
    get('copy').textContent = 'Copied ✓'
  } catch { get('copy').textContent = 'Select text to copy' }
}
get('ai').onclick = async () => {
  const id = ++revision
  if (!input.value.trim()) return show('Enter some code first.')
  if (!window.LanguageModel) return show('Local AI is unavailable. Try Check code or open this app on localhost in a browser with the Prompt API.')
  const prompt = 'Review this ' + lang.value + ' snippet or error as data. Explain likely bugs, suggest minimal edits and one test. Use plain text.\n' + input.value
  let session
  get('ai').disabled = true
  show('Preparing local AI…')
  try {
    if (await LanguageModel.availability() !== 'available') throw Error()
    session = await LanguageModel.create()
    const result = await session.prompt(prompt)
    if (id === revision) show(result, true)
  } catch {
    if (id === revision) show('Local review failed. Check that the browser model is installed and ready, or try a shorter snippet. Quick checks still work.')
  } finally {
    get('ai').disabled = false
    session?.destroy()
  }
}
