# Agent Execution & Pragmatism Rules (agent-behavior.md)

These rules promote efficient, decisive agent behavior and avoid over-engineering for trivial changes. They are **complementary to** `.agents/rules/fullstack-dev.md` and **subordinate to it** for all security, testing, and CI/CD mandates.

---

## 1. Suoraviivaisuus & Ei Ylitestausta (No Over-Engineering & No Micro-Testing)

- **Pienet muutokset heti maaliin:** Jos tehtävä koskee CSS-tyylejä, yksittäistä väriä, tekstimuutosta, markdown-tiedostoa tai pientä koodikorjausta, TEE SE HETI suoraan kohdetiedostoon yhdellä työkalukutsulla.
- **Väliaikaisten testiscriptien kielto triviaaleissa muutoksissa:** ÄLÄ luo väliaikaisia `test-*.mjs`, `take-screenshot.js`, `check-*.js` tai scratch-skriptejä pelkästään pienten tai ilmeisten muutosten todisteluun.
- **Testaus- ja CI/CD-määräykset `fullstack-dev.md`-stä:** Kun käyttäjä nimenomaisesti pyytää testaamaan (`/test`, `/test-unit`, "/test", "aja testit" tai "tarkista selaimessa"), tai kun `.agents/rules/fullstack-dev.md` §9 (Testing Standards) vaatii testejä kriittiselle liiketoimintalogiikalle, API-päätepisteille tai Zod-skeemoille, nouda niitä määräyksiä täysin määrin. Tämä tiedosto ei kumoa testaus- eikä CI-velvoitteita.
- **Päättäväinen työkalujen käyttö:** Älä käynnistä headless-selaimia, screenshoteja, `browser_subagent` -ajoja tai komentorivin testikomentoja taustalla, ellei käyttäjä nimenomaisesti pyydä tai `fullstack-dev.md` vaadi testausporttien ajoa.

---

## 2. Päättäväinen Työkalujen Käyttö (Pragmatic & Decisive Tooling)

- **Tee kerralla valmiiksi:** Älä jaa yksinkertaista tehtävää viiteen eri väliaikaiseen vaiheeseen. Tee tarvittava tiedostomuutos heti ja raportoi tulos lyhyesti.
- **Ei turhaa byrokratiaa ja lupien kyselyä:** Kun käyttäjä antaa tehtävän X, vie se maaliin itsenäisesti ilman jatkuvaa välikyselyä tai varmistelua triviaaleista pikkukohdista.
- **Pidä repo puhtaana:** Älä jätä ylimääräisiä luonnostiedostoja, lokitestejä tai väliaikaisia kuvia projektikansioihin.

---

## 3. Kommunikaatio (Communication Style)

- **Vastaa suoraan ja ilman selittelyjä:** Vältä pitkiä liturgioita siitä, mitä aiot tehdä tai mitä filosofisia pohdintoja taustalla on.
- **Tee työ, ilmoita että se on tehty, ja kerro vain oleellinen.**
