import urllib.request, urllib.parse, urllib.error
U="https://docs.google.com/forms/d/e/1FAIpQLSc1bKNpPpMOj_-BuegPi8roZtYkzeQ1mKqECW67-KBP95np5A/formResponse"
for a,b in [("Maybe","No"),("Maybe","Yes — I can book"),("Out — cannot play","Yes — I can book")]:
    d=urllib.parse.urlencode({"entry.1148040249":"Bhuvan","entry.65543581":a,"entry.1881192809":b,"fvv":"1","pageHistory":"0","fbzx":"6989872549407912536"}).encode()
    try: r=urllib.request.urlopen(urllib.request.Request(U,data=d)); print(a,"|",b,"->",r.status)
    except urllib.error.HTTPError as e: print(a,"|",b,"->",e.code, e.read()[:0])
