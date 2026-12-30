"""Executar com o jogo em localhost:8080. Usa uma sessão temporária do navegador."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(8000)
    ev = page.evaluate
    def abrir(modo=''):
        page.goto('http://localhost:8080/' + ('?teste='+modo if modo else ''))

    abrir()
    assert ev('[s.flock,turnout(),ids26().length,s.ch.people.filter(p=>p.server).length]') == [8,8,6,2]
    page.get_by_text('Resumir este domingo',exact=True).last.click()
    ev('D.close();Galeria26.abre()')
    for i in range(5):
        page.locator(f'[data-lugar="{i}"]').click()
        page.locator(f'[data-arte="{i}"]').click()
    page.locator('[data-usar]').click()
    page.reload()
    assert ev('s.ch.sacras26') == list(range(5))
    assert ev('s.flock') == 9
    etapas = ev("""()=>{
      s.day=1;s.own=true;s.done=[];s.ch.clock=10
      visit14(4,[75,77,88,6])
      const etapas=[]
      for(let i=0;i<4;i++){s.ch.rep=i;if(i)reforma26();etapas.push([s.flock,turnout(7),present16()])}
      return etapas
    }""")
    for a,b in zip(etapas, etapas[1:]):
        assert all(i<j for i,j in zip(a,b)), etapas
    assert ev('s.ch.volta26.ativos.includes(75)')
    assert ev("""()=>{
       const {xp,points}=s.ch
       voltar26(100);voltar26(100);s.altar=2;s.design.mensa=2;save()
       return [s.flock,new Set(s.ch.volta26.ativos).size,s.ch.xp-xp,s.ch.points-points]
    }""") == [100,100,100,25]
    abrir('galeria')
    assert ev('altarSimples18()') and page.locator('[data-arte]').count()==13
    abrir('quadros')
    page.locator('button[data-do=galeria26]').click()
    page.locator('[data-arte="7"]').click()
    page.locator('[data-usar]').click()
    assert ev('selected11().picture')=='sacra26-7'
    for forma in range(3):
        abrir('missa&forma='+str(forma))
        assert ev("missa17.padre.f.opts.objeto")=='velado'
        assert ev("missa17.acol.filter(a=>a.f.opts.objeto==='missal').length")==1
        # Acelerar os minijogos apenas na cópia de teste.
        ev('recitation=next=>next();homily=(host,next)=>next(3);void 0')
        saida = False
        for _ in range(20):
            page.wait_for_timeout(160)
            if not ev('!!missa17'):break
            titulo=ev("document.querySelector('.film')?.innerText||''")
            if 'Procissão de saída' in titulo:
                saida=True
                assert ev("missa17.padre.f.opts.objeto")=='velado'
                assert ev("missa17.acol.some(a=>a.f.opts.objeto==='missal')")
            if ev('missa17?.cena?.d<100'):
                ev('missa17.cena.t=missa17.cena.d-'+('1' if 'Ite' in titulo else '0'))
        assert saida and not ev('!!missa17')
    abrir()
    assert ev('[s.flock,s.altar]') == [100,2]
    assert not errors,errors
    print("OK",etapas)
    browser.close()
