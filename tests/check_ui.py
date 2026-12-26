"""Offline integration checks using an isolated browser context."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys
sys.stdout.reconfigure(encoding='utf8')
url=(Path(__file__).resolve().parents[1]/'index.html').as_uri()
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome')
    issues=[]
    for w,h in [(1440,960),(390,844)]:
        page=browser.new_page(viewport={'width':w,'height':h})
        page.on('pageerror',lambda e: issues.append(str(e)))
        page.on('requestfailed',lambda req: issues.append('missing '+req.url))
        page.on('request',lambda req: issues.append('external '+req.url) if req.url.startswith('http') else None)
        page.set_default_timeout(4000)
        page.goto(url)
        page.wait_for_function("window.document.querySelectorAll('.chapter').length===15")
        page.add_style_tag(content='*{scroll-behavior:auto!important;transition:none!important}')
        def click(act):page.locator('[data-act="'+act+'"]:visible').first.click()
        click('surface')
        page.locator('[data-group="1"]').click()
        assert page.locator('.chapter').count()==5
        click('list')
        page.locator('[data-group="2"]').click()
        assert page.locator('.list .chapter').count()==6
        click('grid')
        page.locator('[data-group="0"]').click()
        page.locator('.actions .primary').click()
        page.wait_for_selector('.lead')
        click('graph-zoom')
        assert page.locator('dialog .chart-zoom svg').count()==1
        click('in')
        click('out')
        click('close')
        click('note')
        page.locator('#memo').fill('**摘要** $a_1$')
        assert page.locator('#preview .katex').count()==1
        click('save')
        click('star')
        click('finish')
        assert page.evaluate("state.learned.includes('1.1')")
        page.reload()
        assert page.evaluate("state.stars.includes('#learn/1.1') && state.learned.includes('1.1') && !!state.notes['#learn/1.1']")
        click('theme')
        assert page.evaluate('dark()')
        click('theme')
        click('reader')
        assert page.locator('#bookfile').count()==1
        page.locator('#bookfile').set_input_files(dict(name="test.pdf",mimeType="application/pdf",buffer=b"%PDF-1.4"))
        page.fill('#offset','21')
        assert page.locator('#booklink').get_attribute('href').endswith('#page=21')
        click('close')
        page.goto(url+'#work')
        page.wait_for_selector('#task-filter')
        assert page.locator('.panel a[href^="#task/"]').count()==375
        page.select_option('#task-filter','starter')
        assert page.locator('.panel a[href^="#task/"]').count()==63
        page.select_option('#task-filter','all')
        page.locator('a[href="#work/16"]').first.click()
        page.wait_for_function("document.querySelectorAll('.panel a.item').length===68")
        click('draw-task')
        page.wait_for_selector('.paperframe')
        assert '#task/16-' in page.url
        page.keyboard.press('Control+k')
        page.locator('#query').fill('3-18')
        page.locator('#results a').first.click()
        page.wait_for_selector('.paperframe')
        assert page.url.endswith('task/3-18')

        click('step')
        assert page.locator('.step:visible').count()==1
        click('step')
        click('step')
        assert page.locator('.derivation progress').evaluate('p=>p.value')==1
        click('back-step')
        assert page.locator('.step:visible').count()==2
        assert page.locator('.derivation progress').evaluate('p=>p.value')==0
        click('solve')
        assert page.locator('.answer:visible').count()==1
        click('back-step')
        assert page.locator('.answer:visible').count()==0
        assert page.locator('.step[hidden]').count()==2
        click('step')
        assert page.locator('.verify:visible').count()==1
        click('solve')
        assert page.locator('.step:visible').count()==0
        click('review')
        click('finish')
        assert page.evaluate("state.review.length===0 && state.done.length===1")
        page.goto(url+'#terms')
        page.wait_for_selector('#term-q')
        page.locator('#term-q').fill('贝叶斯')
        assert page.locator('.terms summary').count()>=1
        click('flash');click('flip')
        assert page.locator('.definition').is_visible()
        click('next-card')
        page.goto(url+'#formula')
        page.wait_for_selector('#form-q')
        assert page.locator('.form-row').count()==66
        page.fill('#form-q','贝叶斯')
        assert page.locator('.form-row').count()==1
        page.locator('.form-row .tag').first.click()
        page.wait_for_selector('.lesson-block')
        assert page.url.endswith('/1.5')
        click('search')
        page.fill('#query','条件概率')
        page.locator('#results a[href*="/t"]').first.click()
        page.wait_for_selector('#gloss details[open]')
        page.goto(url+'#home')
        page.wait_for_selector('.hero')
        click('random')
        page.locator('#overlay .choices button').first.click()
        click('close')
        page.goto(url+'#learn/2.2')
        page.wait_for_selector('.dist-case')
        page.locator('#s2 details').first.evaluate("el=>el.open=true")
        page.locator('[data-dist=bin] input').first.press('ArrowLeft')
        params=page.locator('[data-dist=bin] .dist-values').inner_text()
        page.click('[data-combo=C]')
        assert page.locator('#s2 .dist-panel msubsup').first.text_content()=='Cnk'
        assert page.locator('#s2 details[open] msubsup').first.text_content()=='C52'
        assert page.locator('[data-dist=bin] .dist-values').inner_text()==params
        page.reload()
        assert page.locator('[data-combo=C]').get_attribute('aria-pressed')=='true'
        assert page.locator('#s6 .dist-panel msubsup').count()==3
        page.click('[data-combo=brackets]')
        assert page.locator('#s6 .dist-panel msubsup').count()==0
        page.click('[data-combo=C]')
        report=page.evaluate(r"""async()=>{
         const failures=[], checked={lessons:0,tasks:0,labs:0}, overflows=[]
         const check=name=>{
           for(const el of main.querySelectorAll('annotation, svg text')){
             if(/[\/÷／]/.test(el.textContent))failures.push([name,'inline division',el.textContent])
           }
           let root=document.documentElement
           if(root.scrollWidth>innerWidth+1)failures.push([name,root.scrollWidth,'viewport overflow'])
           if(main.innerText.includes('∯')||main.querySelector('code.error'))failures.push([name,'markup'])
           for(let e of main.querySelectorAll('.prose, .choice, .step, .item, .lab-box, .example, .tip, .terms, .adjust, .c-info, .reading, .original, article, .quiz, .feedback, .lab-result, .panel, .lab-title')){
             if(e.scrollWidth>e.clientWidth+2 && e.clientWidth)overflows.push([name,e.className,e.scrollWidth-e.clientWidth])
           }
         }
         const go=h=>{history.replaceState(null,'',h);route()}
         for(let h of ['#home','#work','#terms','#formula','#labs','#saved']){
           go(h); check(h)
         }
         for(let t of tasks){
           go(t.url)
           for(const img of $$('.exercise img'))await img.decode()
           if(!$('.paperframe .prose').innerText.trim())failures.push([t.id,'question'])
           $('[data-act=solve]').click()
           if(!$('.answer').offsetWidth||$$('.step[hidden]').length)failures.push([t.id,'solution'])
           const progress=$('.derivation progress')
           if(progress.value!==t.steps.length || progress.max!==t.steps.length)failures.push([t.id,'step count'])
           check(t.id)
           checked.tasks++
         }
         for(let l of lessons){
           go(l.url)
           if(l.id==='2.2'){
             const charts=$$('[data-dist]')
             if(charts.length!==7||$$('.dist-case details').length!==14) failures.push(['2.2','coverage'])
             for(let chart of charts){
               const initial=chart.querySelector('.dist-values').innerText
               for(let input of chart.querySelectorAll('input')){
                 for(let limit of ['min','max']){
                   input.value=input[limit]
                   input.dispatchEvent(new Event('input'))
                   if(/NaN|Infinity|undefined/.test(chart.innerText)) failures.push([chart.dataset.dist,limit])
                 }
               }
               chart.querySelector('[data-k]').click()
               chart.querySelector('[data-reset-dist]').click()
               if(initial!==chart.querySelector('.dist-values').innerText) failures.push([chart.dataset.dist,'reset'])
             }
           }
           $$('article details').forEach(t=>t.open=true)
           let buttons=$$('article [data-choice]')
           buttons[(l.quiz[2]+1)%buttons.length].click()
           if(!$('.bad'))failures.push([l.id,'bad answer'])
           buttons[l.quiz[2]].click()
           if(!$('.good'))failures.push([l.id,'good answer'])
           await document.fonts.ready
           check(l.id)
           checked.lessons++
           if(!LAB[l.id]){failures.push([l.id,'lab missing']);continue}
           for(let x of $$('.adjust input')){
             for(let stop of ['min','max']){
               x.value=x[stop];x.dispatchEvent(new Event('input'))
               if(!$('.graph svg')||/NaN|Infinity|undefined/.test($('.graph').innerHTML+$('.lab-result').innerText))failures.push([l.id,'draw'])
             }
           }
           $('[data-act=run-lab]')?.click()
           $('[data-act=reset-lab]').click()
           go('#lab/'+l.id);check('lab'+l.id);checked.labs++
         }
         return {checked,failures,overflows,math:errors}
        }""")
        assert report['checked']=={'lessons':73,'tasks':375,'labs':73}
        print(w,json.dumps(report,ensure_ascii=False),flush=True)
        issues.extend(report['failures']+report['math']+report['overflows'])
        page.close()
    browser.close()
    if issues:
        print('Problems',len(issues),issues[:10])
        sys.exit(1)
    print('PASS')
