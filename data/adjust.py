"""Hand corrections to the T20 overall ratings, used by ratings.py and leagues.py.
Results alone rate players with few matches too low, so the middle of the range is lifted a little (LIFT) and
the players below are set by judgement. These are the game's own estimates, not official ratings."""
SET={n.strip():int(k) for k,v in {
 94:'Jasprit Bumrah',92:'Rashid Khan',91:'Abhishek Sharma',90:'Heinrich Klaasen,Nicholas Pooran,Jos Buttler,Travis Head',
 89:'Varun Chakaravarthy,Josh Hazlewood',88:'Finn Allen,Yashasvi Jaiswal,Pat Cummins,Virat Kohli,Phil Salt,Mitchell Marsh,Kagiso Rabada',
 87:'Shaheen Shah Afridi,Ishan Kishan,Matheesha Pathirana,Shubman Gill,Tim David',86:'Sahibzada Farhan,Pathum Nissanka,Haris Rauf,Noor Ahmad,Suryakumar Yadav,Nathan Ellis',
 85:'Josh Inglis,Abrar Ahmed,Lockie Ferguson,Trent Boult,Rishabh Pant,Sai Sudharsan,Vaibhav Sooryavanshi,Marcus Stoinis,Glenn Maxwell',
 84:'Shai Hope,Matt Short,Cooper Connolly,David Warner,Sam Curran,Mitch Owen,Liam Livingstone,Spencer Johnson,Rohit Sharma,Mohammed Siraj,Ben Duckett',
 83:'Jhye Richardson,Ben Dwarshuis,Babar Azam,Mohammad Rizwan,Aaron Hardie,Lance Morris,Xavier Bartlett,Sean Abbott,Ashton Turner',
 82:'Jack Edwards,Josh Philippe,Riley Meredith',81:'Jake Fraser-McGurk,Matt Kuhnemann,Callum Vidler,Will Sutherland',
 80:'Mahli Beardman,Ollie Peake,Jason Behrendorff,Joel Davies,Ben McDermott',79:'Lloyd Pope,Sam Konstas,Tanveer Sangha,Ashton Agar,Chris Lynn,Joel Paris',
 78:'Peter Siddle,Zak Crawley,Jordan Silk,Hayden Kerr,Marnus Labuschagne,Matt Gilkes',77:'Ollie Davies,Brendan Doggett,Billy Stanlake,Todd Murphy',
 75:'Harry Dixon,Hugh Weibgen,Wes Agar,Tom Straker,Harjas Singh,Cameron Bancroft',74:'Brody Couch,Campbell Kellaway,Jafer Chohan'}.items() for n in v.split(',')}
def ovr(t,b,w):return round(max(b,w)+(min(max(min(b,w)-50,0),40)*.1 if t=='A' else 0))
def lift(v):return v+3*max(0,1-abs(v-74)/9)
def adjust(n,t,b,w):
    if n in SET:
        g=SET[n]
        for _ in range(60):
            o=ovr(t,b,w)
            if o==g:break
            d=1 if g>o else -1
            if t in'FS':w+=d
            elif t in'BW':b+=d
            elif abs(b-w)<=12:b+=d;w+=d
            elif b>w:b+=d
            else:w+=d
        return t,min(98,b),min(98,w)
    if t in'FS':w=round(lift(w))
    elif t in'BW':b=round(lift(b))
    else:
        d=round(lift(max(b,w))-max(b,w));b+=d;w+=d
    return t,b,w
