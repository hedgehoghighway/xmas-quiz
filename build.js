// Shared by the local browser builder and the optional Node command.
async function buildQuiz(read) {
  function check(ok, message) {
    if (!ok) throw new Error(message)
  }
  async function json(path) {
    try { return JSON.parse((await read(path)).replace(/^\uFEFF/, '')) }
    catch (error) { throw new Error(path + ' — ' + error.message) }
  }
  const text = value => typeof value === 'string' && value.trim()
  const teams = await json('teams.json')
  check(Array.isArray(teams) && teams.length >= 2, 'teams.json needs at least two teams.')
  const names = new Set()
  for (const team of teams) {
    const name = typeof team === 'string' ? team : team?.name
    check(text(name) && !names.has(name.trim().toLowerCase()), 'teams.json needs unique, non-empty names.')
    check(team.players === undefined || typeof team.players === 'string', 'players must be a comma-separated string.')
    names.add(name.trim().toLowerCase())
  }
  const images = await json('images.json')
  const extras = await json('extras.json')
  const manifest = await json('rounds.json')
  check(Array.isArray(manifest) && manifest.length, 'rounds.json needs at least one round.')
  const rounds = []
  for (const [index, entry] of manifest.entries()) {
    const {file, inRoom = false, ...round} = entry
    const label = 'rounds.json, round ' + (index + 1)
    check(text(round.title) && /^questions\/[\w-]+\.json$/.test(file), label + ' needs a title and questions/filename.json.')
    check(typeof inRoom === 'boolean', label + ' requires true or false for inRoom.')
    if (inRoom || round.maxPoints !== undefined)
      check(Number.isInteger(round.maxPoints) && round.maxPoints > 0, label + ' needs a positive integer maxPoints.')
    if (round.tieBreak)
      check(inRoom && round.maxPoints === 1 && index === manifest.length - 1, label + ' must be last, in-room and worth one point.')
    const list = await json(file)
    check(Array.isArray(list) && (list.length || inRoom), file + ' needs an array of questions.')
    for (const [i,q] of list.entries()) {
      const where = file + ', question ' + (i + 1)
      check(text(q?.question), where + ' needs question text.')
      if (q.options !== undefined) {
        check(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 4 &&
          q.options.every(text) && [...'ABCD'.slice(0,q.options.length)].includes(q.correctOption) && !q.images,
          where + ' needs 2–4 options and a matching correctOption letter.')
      } else check(text(q.answer), where + ' needs an answer.')
      if (q.images !== undefined) {
        check(Array.isArray(q.images) && [1,2].includes(q.images.length) &&
          q.images.every(img => text(img.alt) && images[img.asset]?.startsWith('data:image/')) &&
          (!q.correctImage || (q.images.length === 2 && ['A','B'].includes(q.correctImage))),
          where + ' needs valid images.json keys, alt text and optional correctImage A or B.')
      }
    }
    round.questions = inRoom ? [] : list
    if (inRoom && list.length) round.hostQuestions = list
    rounds.push(round)
  }
  const template = await read('quiz.html')
  check(template.includes('{{QUIZ_DATA}}'), 'Missing quiz.html template placeholder.')
  const data = JSON.stringify({...extras, teams, images, rounds}).replaceAll('<','\\u003c')
  return template.replace('{{QUIZ_DATA}}', () => data)
}

if (typeof module !== 'undefined') {
  const fs = require('node:fs/promises')
  const path = require('node:path')
  buildQuiz(file => fs.readFile(path.join(__dirname, 'source', file), 'utf8'))
    .then(html => fs.writeFile(path.join(__dirname,'Quiz2026.html'), html))
    .catch(error => { console.error(error.message); process.exitCode = 1 })
}

