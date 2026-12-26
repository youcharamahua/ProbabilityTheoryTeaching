"""Exercise the primer, recovery after a mistake and all section-specific hints offline."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
with sync_playwright() as driver:
    browser = driver.chromium.launch(channel="chrome")
    for w in (390, 320, 1440):
        page = browser.new_page(viewport={"width": w, "height": 850},
                                reduced_motion="reduce", offline=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("requestfailed", lambda r: errors.append(r.url))
        page.set_default_timeout(5000)
        page.goto((ROOT / "index.html").as_uri())
        click = page.click

        def layout():
            assert not errors, errors[:3]
            assert page.evaluate("document.body.scrollWidth<=innerWidth+1 && !errors.length"), page.url

        click('.start-link')
        page.wait_for_selector('#coin-stage')
        layout()
        click('[data-pair="0"]')
        click('[data-coins=check]')
        assert page.inner_text('.again')
        for i in range(3):
            click(f'[data-pair="{i}"]')
        click('[data-coins=check]')
        assert page.inner_text('.right')
        click('[data-coins=check]')
        page.reload()
        page.wait_for_selector('[data-guess]')
        for k in (1,2):
            click('[data-guess="0"]')
            assert page.inner_text('.again')
            assert page.locator('[data-guess].try-again').count()==1
            click('[data-guess="1"]')
            assert page.inner_text('.right')
            layout()
            click('[data-coins=check]')
        page.wait_for_selector('.compare-cases')
        layout()
        click('[data-coins=reset]')
        click('#coin-stage a')
        page.wait_for_selector('#quiz')
        click('#quiz [data-choice="0"]')
        assert page.evaluate("""()=>{
            const probe=document.createElement('span')
            probe.style.background='var(--warm)'
            document.body.append(probe)
            const ok=getComputedStyle(probe).backgroundColor===getComputedStyle(document.querySelector('#quiz .bad')).backgroundColor
            probe.remove()
            return ok
        }""")
        click('[data-act=help-quiz]')
        assert page.locator('details.bridge[open]').count()
        click('.crumb a')
        click('.miss-link')
        assert page.input_value('#quiz-scope')=='missed'
        click('#overlay [data-choice="1"]')
        click('[data-act=close]')
        assert page.locator('.miss-link').count()==0
        click('[data-act=random]')
        assert page.input_value('#quiz-scope')=='1'
        page.select_option('#quiz-scope','15')
        assert page.get_attribute('#quick-quiz','data-ref').startswith('15.')
        page.select_option('#quiz-scope','learned')
        assert not page.locator('#quick-quiz').count()
        click('[data-act=close]')
        page.goto((ROOT/'index.html').as_uri()+'#learn/1.1/quiz')
        click('#quiz [data-choice="1"]')
        click('[data-act=learn-next]')
        page.wait_for_function("current?.id==='1.2'")
        assert page.evaluate("state.learned.includes('1.1')")
        if w==320:
            click('[data-act=theme]')
            click('[data-act=font]')
        result=page.evaluate("""()=>{
          let hints=0,fail=[]
          const fits=(id)=>{if(document.body.scrollWidth>innerWidth+1)fail.push(id)}
          for(const l of lessons){
            history.replaceState(null,'',l.url)
            route()
            const el=$('.bridge')
            el.open=true
            fits(l.id)
            const b=Bridges[l.id]
            if(b.previous&&!byID(b.previous))fail.push(l.id+' missing pre-requisite')
            const buttons=$$('#quiz [data-choice]')
            const feedback=new Set()
            for(const [i,button] of buttons.entries()){
              if(i===l.quiz[2])continue
              button.click()
              const note=$('#quiz .feedback')
              const text=note.innerText
              if(!note.querySelector('.wrong')||text.includes('undefined'))fail.push(l.id+' wrong hint')
              feedback.add(text)
              note.querySelector('details').open=true
              fits(l.id)
              hints++
            }
            if(feedback.size!==2)fail.push(l.id+' duplicate')
            buttons[l.quiz[2]].click()
            if(!$('#quiz .good')||!state.quiz[l.id])fail.push(l.id+' correct')
          }
          return {hints,fail,errors}
        }""")
        print(w, str(result)[:250],flush=True)
        assert result==dict(hints=146,fail=[],errors=[])
        layout()
        page.close()
    browser.close()
