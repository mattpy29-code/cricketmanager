"""Builds the other leagues, Test and one-day squads in index.html.  Run: python3 data/leagues.py  (after ratings.py)

Squad lists: data/squads.txt. Ratings: anyone already rated in ratings.py keeps that T20 rating.
Everyone in RATE below is my own estimate. Players I know little about sit near 58 to 63.
Test ratings are separate estimates (TEST), so white-ball specialists are not good Test players just by name.
"""
from adjust import adjust
import json,os,re,subprocess,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import extra
H=os.path.dirname(os.path.abspath(__file__))
ALIAS={'Shaheen Afridi':'Shaheen Shah Afridi','Salman Agha':'Salman Ali Agha','Allah Ghazanfar':'AM Ghazanfar','Varun Chakravarthy':'Varun Chakaravarthy','Mitchell Owen':'Mitch Owen','Mohammad Wasim Jr':'Mohammad Wasim','Will O\u2019Rourke':'Will O\u2019Rourke'}
# role and rating (batting/bowling): names
RATE="""
B 81/20: Sai Sudharsan,Rajat Patidar,Prabhsimran Singh
B 79/20: Priyansh Arya,Shashank Singh,Najmul Hossain Shanto
B 77/20: Devdutt Padikkal,Nehal Wadhera,Nitish Rana,Ayush Mhatre,Angkrish Raghuvanshi,Rahul Tripathi,Ashutosh Sharma,Prithvi Shaw,Naman Dhir,Aniket Verma,Sameer Rizvi,Rilee Rossouw,Colin Munro,Tom Abell
B 75/20: Sarfaraz Khan,Abdul Samad,Shahrukh Khan,Leus du Plooy,Matthew Breetzke,Smaran Ravichandran,Temba Bavuma,Tawanda Muyeye,Max Holden,Shamim Hossain,Mohammad Naim,Sameer Minhas,Joe Clarke*W,Milind Kumar
B 73/20: Manish Pandey,Shubham Dubey,Yash Rathod,Jordan Hermann,Marques Ackerman,Emilio Gay,Afif Hossain,Mahmudullah,Yasir Ali,Asif Ali,Iftikhar Ahmed,Abdul Samad (Pak),Kiran Carlson,Ben McKinney,Sharjeel Khan,Irfan Khan,Tayyab Tahir,Sanjay Krishnamurthi,Saiteja Mukkamalla,Andre Fletcher*W,Unmukt Chand,Katene Clarke,Keacy Carty,Ackeem Auguste,Muhammad Shahzad,Will Young,Tom Bruce,Chad Bowes,Shan Masood,Saud Shakeel,Abdullah Shafique,Soumya Sarkar
B 71/20: Akshat Raghuwanshi,Pukhraj Mann,Harnoor Singh,Mahmudul Hasan Joy,Zakir Hasan,Habibur Rahman Sohan,Jishan Alam,Sabbir Rahman,David Bedingham,Wihan Lubbe,Asa Tribe,Kirk McKenzie,Teddy Bishop,Louis Kimber,Ollie Pope,Mohammad Naeem,Maaz Sadaqat*A,Khushdil Shah,Yasir Khan,Henry Nicholls,Leo Carter,Nick Kelly,Dale Phillips,Josh Clarkson,Rhys Mariu,Troy Johnson,Kevin Wickham,Shehan Jayasuriya,Jyd Goolie
B 68/20: Uday Saharan,Ashwin Hebbar,Aryaman Singh,Sahil Parakh,Aman Khan,Aman Rao,Sarthak Ranjan,Mominul Haque,Rony Talukdar,Shahadat Hossain Dipu,Sabbir Hossain,Mahfijul Islam Robin,Jarren Bacher,Jason Rowles,Mitchell van Buuren,Keagan Lion-Cachet,Daniel Smith,Haider Ali,Shamyl Hussain,Kashif Ali,Mirza Tahir Baig,Abdullah Fazal,Shahzaib Khan,Ahmed Hussain,Kamran Ghulam,Sean Dickson,Ollie Sykes,Charlie Allison,Ben Mayes,James Sales*A,Matthew Montgomery*A,Agni Chopra,Saif Badar,Nitish Kumar,Lahiru Milantha,Mukhtar Ahmed,Rahul Jariwala,Curtis Heaphy,Joe Carter,Henry Cooper,Robbie O'Donnell,Jacob Cumming,Thorn Parkes,Samuel Morgan,Nick Greenwood,Jesse Tashkoff*A,Jock McKenzie,Matt Boyle,Mikyle Louis,Leniko Boucher,Shaqkere Parris,Cephas Cooper,Kevlon Anderson,Kadeem Alleyne,Jordan Johnson,Karima Gore
B 64/20: Kodimela Himateja,Rahul Kumar,Divyansh Joshi,Navpreet Singh,Onkar Tarmale,Sairaj Patil*A,Siddharth Joon,Rohan Rana,Kounain Quraishi,Samant Jakhar,Vikalp Tiwari,Badal Rawat,Muhammad Akhlaq,Ahsan Ali,Iftakhar Hossain,Mehedi Hasan Sohag,Matthew de Villiers,Janco Smit*A,Josh Breed,Oliver Whitehead,Lehan Botha,Jahanzaib Sultan,Khan Zeb,Farhan Yousuf,Awais Zafar,Saad Ali,Fawad Ali,Mohammad Faiq,Shahab Khan,Caleb Falconer,Seb Morgan,Karthik Gattepalli,Matthew Tromp,Joshua Tromp,Calvin Savage*A,Tajinder Dhillon,Sunny Patel,Faisal Khan Ahmadzai,Saideep Ganesh,Aakarshit Gomel,Anirudh Immanuel,Sharad Lumba,Sujit Nayak*A,Ali Sheikh,Lachlan Stackpole,Luke Watson,Samrath Singh,Rohit Kumar,Cam Paul,Matt Rowe,Sam Cassidy,Xavier Bell,James Naylor,Snehith Reddy,Jack Boyle,Toby Hart,Tom Jones,Jamal Todd,Oscar Jackson,Gareth Severin,James Hartshorn,Kenneth Pennyfeather,Damien Joachim,Riyad Latiff,Zishan Motara,Noelle Leo,Johann Jeremiah,Tamarie Redwood,Brian Barnes,Anthony Dacres,Michael Palmer,Jaden Carmichael,Crystian Thurton,Leroy Lugg,Jayed Ullah,Moinul Islam,Shykat Ali*A,Rahmatullah Ali,Krains Fuletra*A
W 82/20: Jordan Cox,Shai Hope
W 80/20: Dhruv Jurel
W 77/20: Urvil Patel,Kartik Sharma,Abishek Porel,Michael Pepper,Tom Kohler-Cadmore,Mohammad Haris
W 74/20: Anuj Rawat,Kumar Kushagra,Vishnu Vinod,Tejasvi Dahiya,Salil Arora,Ravi Singh,Nurul Hasan,Mahidul Islam Ankon,Azam Khan,Rubin Hermann,Connor Esterhuizen,Tom Moores,James Rew,Niroshan Dickwella,Mitch Hay,Jewel Andrew,Kamil Pooran,Mushfiqur Rahim,Shayan Jahangir,Dane Cleaver
W 71/20: Kyle Verreynne,Thomas Rew,Akbar Ali,Irfan Sukkur,Haseebullah Khan,Joshua Da Silva,Tom Latham,Tom Blundell,Cam Fletcher,Max Chu,Kemol Savory,Smit Patel,Tom Alsop
W 66/20: Mohammad Mithun,Zahiduzzaman Sagor,Saad Baig,Bismillah Khan,Ben Pomare,Callum McLachlan,Lachie Harper,Jahmar Hamilton,Rivaldo Clarke,Rivaldo Clarke,Jamie Cornelius,Demetrius Richards,Tawfique Khan Tushar,Ryshon Williams,Andrew Rambaran,Kunwarjeet Singh
A 78/84: Ravindra Jadeja
A 70/80: Krunal Pandya,Mehidy Hasan Miraz
A 76/74: Venkatesh Iyer,Rahul Tewatia,Corey Anderson
A 72/72: Shahbaz Ahmed,Ramandeep Singh,Vipraj Nigam,Delano Potgieter,Patrick Kruger,James Coles,Ben Kellaway,Dan Mousley,Dan Lawrence,Paul Walter,Lewis Gregory,Ed Barnard,Tom Lawes,Kofi James,Angelo Perera,Hassan Khan,Shubham Ranjane,Dean Foxcroft,Benny Howell,Aamer Jamal,Andile Simelane,Angelo Mathews,Harsh Dubey
A 74/64: Ayush Badoni
A 66/70: Arshin Kulkarni,Raj Bawa,Nishant Sindhu,Suryansh Shedge,Ramakrishna Ghosh,Prashant Veer,Anukul Roy,Musheer Khan,Shivang Kumar,Kanishk Chouhan,Dian Forrester,Duan Jansen,Dayyaan Galiem,Bryce Parsons,Tristan Luus,Eathan Bosch,Mohammad Saifuddin,Ariful Islam,Ziaur Rahman,Shuvagata Hom,Nasir Hossain,SM Meherob,Abdul Gaffar Saqlain,Wasim Akram Jnr,Hammad Azam,Saad Masood,Arafat Minhas,Amad Butt,Hamza Sohail,Aqib Ilyas,Haroon Arshad,Shahid Aziz,Brett Hampton,Matty Revis,Saif Zaib,Jordan Clark,Nyeem Young,Shamar Springer,Shadrack Descarte,Justin Greaves,Junior Sinclair,Navin Bidaisee,Keemo Paul,Obus Pienaar,Ian Holland,Mohammad Mohsin,Abhimanyu Lamba,Sean Solia,Muhammad Abbas,Luke Georgeson,Thomas Kaber,Brad Schmulian,Joshua James,Carmi le Roux,Salman Hossain,Asif Mehmood
A 60/63: Madhav Tiwari,Emanjot Singh Chahal,Krish Bhagat,Kartik Chadha,Daksh Kamra,Kristopher Ramsaran,Abdullah Al Mamun,Tofael Ahmed,Rahatul Ferdous,Zubaid Akbari,Abdul Halim,Imran Randhawa,Rizwan Mehmood,Shehzad Gul,Atizaz Habib Khan,Maaz Khan,Khuzaima Tanveer,Angus Schaw,Jake Gibson,Zak Gibson,Ryan Harrison,Zynul Ramsammy,Richie Looknauth,Mikkel Govia,Nathan Edward,Micah McKenzie,Dillon Douglas,Kyron Phillips,Amari Goodridge,Sion Hackett,Deethmar Anderson,Reon Edwards,Michael Clarke (Jam),Ronaldo Alimohamed,Shaaron Lewis,Ayan Desai
F 22/86: Mohammed Shami
F 25/84: Bhuvneshwar Kumar,Harshal Patel
F 20/81: Avesh Khan,T Natarajan,Khaleel Ahmed,Sandeep Sharma,Mohammad Amir,Mayank Yadav,Naseem Shah
F 38/80: Deepak Chahar,Gus Atkinson,Nathan Smith
F 45/80: Shardul Thakur,Jordan Thompson
F 20/79: Mukesh Kumar,Yash Dayal,Tushar Deshpande,Mohsin Khan,Vyshak Vijaykumar,Vaibhav Arora,Nahid Rana,Hasan Mahmud,Prince Yadav,Akash Deep,Richard Gleeson,Chris Wood,Tom Helm,Auqib Dar
F 18/77: Blair Tickner
F 22/77: Anshul Kamboj,Arshad Khan,Jaydev Unadkat,Kartik Tyagi,Ashwani Kumar,Mukesh Choudhary,Yash Thakur,Rasikh Salam,Sonny Baker,Lizaad Williams,Lutho Sipamla,Hardus Viljoen,Daryn Dupavillon,Scott Currie,Matthew Potts,Sam Cook,Olly Stone,George Scrimshaw,Cameron Gannon,Shadley van Schalkwyk,Abbas Afridi,Mohammad Hasnain,Khurram Shahzad,Mohammad Ali,Mir Hamza,Akif Javed,Ahmed Daniyal,Scott Kuggeleijn,Ben Lister,Logan van Beek,Dan Worrall
F 20/74: Gurjapneet Singh,Akash Singh,Gurnoor Brar,Ashok Sharma,Yudhvir Singh,Sakib Hussain,Praful Hinge,Brijesh Sharma,Khaled Ahmed,Ebadot Hossain,Ripon Mondol,Rejaur Rahman Raja,Codi Yusuf,Tiaan van Vuuren,Nqobani Mokoena,Salman Irshad,Ali Raza,Ubaid Shah,Shahnawaz Dahani,Ihsanullah,Hunain Shah,Jahandad Khan,Khalil Ahmed,Matt Fisher,Henry Crocombe,Dillon Pennington,Ben Sanderson,Ben Raine,Eddie Jack,Tom Aspinwall,Michael Rae,Kristian Clarke,Brett Randell,Fraser Sheat,Henry Shipley,Nial Smith,Ramon Simmonds,McKenny Clarke,Johann Layne,Rushil Ugarkar,Mrittunjoy Chowdhury,Zia-ul-Haq
F 18/70: Arjun Tendulkar,Sushant Mishra,Saurabh Dubey,Raj Limbani,Abhinandan Singh,Sukhdeep Singh Bajwa,Shohidul Islam,Ruyel Miah,Kamrul Islam Rabbi,Maruf Mridha,Musfik Hasan,Mehedi Hasan Rana,Abu Hider Rony,Sumon Khan,Mukidul Islam,Robiul Haque,Mohammad Rubel,Shakhir Hossain,Bayanda Majola,Gideon Peters,CJ King,JP King,JJ Basson,Evan Jones,Mohammad Farooq,Rizwanullah,Nisar Ahmed,Mir Hamza Sajjad,Sameen Gul,Saqib Khan,Arshad Iqbal,Muhammad Ismail,Mohammad Amir Khan,Tayyab Arif,Adam Finch,Manny Lumsden,Simon Keene,Angus Olliver,Jordan Sussex,Sean Davey,Jesse Frew,Scott Janett,Gus McKenzie,Joey Field,Ray Toole,Toby Findlay,Matt Fisher (NZ),Josh Brown (NZ),Taylor Bettelheim,Matt Bacon,Mason Clarke,Zac Cumming,Danru Ferns,Jarrod McKay,Thomas O'Connor,Liam Dudding,Sam Mycock,Yahya Zeb,Mohammad Ilyas,Juanoy Drysdale,Jasdeep Singh,Amshi de Silva,Abhishek Paradkar,Darel Cyrus,Keon Gaston,Isai Thorne,Giovonte Depeiza,Jedidiah Martin,Nathan Sealy,Shian Brathwaite,Zion Brathwaithe,Govasta Edmond,Abdul-Raheem Toppin,Vivek Shelar,Manvanth Kumar,Pratyush Kumar,Abhilash Shetty,Bailapudi Yeswanth,Mukul Choudhary,Abu Hashem,Abdul Subhan
S 18/84: Yuzvendra Chahal
S 40/80: Ravichandran Ashwin
S 20/79: Digvesh Rathi,Rahul Chahar,Suyash Sharma,Sai Kishore,Harpreet Brar,Nasum Ahmed,Simon Harmer
S 20/76: Zeeshan Ansari,Manav Suthar,Taijul Islam,Tanvir Islam,Senuran Muthusamy,Asif Afridi,Usama Mir,Tom Hartley,Callum Parkinson,Nathan Sowter,Danny Briggs,Mason Crane,Liam Patterson-White,Nosthush Kenjige,Faisal Akram,Prenelan Subrayen,Shreyas Gopal,Jayant Yadav,Kevin Sinclair,Joshua Bishop,Ajaz Patel,Adithya Ashok,Jayden Lennox,Vicky Ostwal
S 20/71: Tripurana Vijay,Manimaran Siddharth,Prashant Solanki,Raghu Sharma,Jhathavedh Subramanyan,Yash Raj Punja,SDVN Prasad,Kartik Yadav,Rakibul Hasan,Aliss Al Islam,Nayeem Hasan,Nazmul Islam Apu,Arafat Sunny,Hasan Murad,Wasi Siddique,Dane Piedt,Kyle Simmonds,Mehran Mumtaz,Khalid Usman,Momin Qamar,Jalat Khan,Amila Aponso,Yasir Mohammad,Tim Pringle,Ben Lockrose,Peter Younghusband,Amogh Paranjpe,Raunaq Kapur,Ashmead Nedd,Avinash Mahabirsingh,Anderson Mahase,Jeavor Royal,Ramaal Lewis,Adrian Sukhwa,Lee John
"""
# Test match sides: from the latest squads found, plus regulars. Ratings are Test ratings.
TEST=[
('Australia','#d9b400',"Travis Head B89/45,Jake Weatherald B76/20,Jack Clayton B74/20,Steve Smith B90/25,Cameron Green A80/72,Josh Inglis W76/20,Alex Carey W84/20,Pat Cummins F45/91,Scott Boland F20/87,Todd Murphy S25/79,Josh Hazlewood F15/90,Mitchell Starc F42/88,Nathan Lyon S25/88,Usman Khawaja B80/20,Marnus Labuschagne B81/40,Beau Webster A77/68,Michael Neser F46/80,Matt Kuhnemann S22/79"),
('England','#c8102e',"Ben Duckett B84/20,Ben McKinney B73/20,Emilio Gay B72/20,Joe Root B93/50,Harry Brook B90/35,Jordan Cox B75/20,Dan Lawrence A74/55,Jamie Smith W82/20,Jofra Archer F38/86,Gus Atkinson F45/83,Sonny Baker F15/74,Sam Cook F22/78,Liam Patterson-White S40/73,Ollie Robinson F40/84,Josh Tongue F20/82,Ben Stokes A83/82,Jacob Bethell A78/60,Zak Crawley B76/20"),
('India','#1665d8',"Yashasvi Jaiswal B89/25,KL Rahul B84/20,Sai Sudharsan B76/20,Shubman Gill B87/20,Devdutt Padikkal B75/20,Rishabh Pant W87/20,Dhruv Jurel W79/20,Ravindra Jadeja A82/87,Washington Sundar A76/78,Nitish Kumar Reddy A73/67,Kuldeep Yadav S28/85,Jasprit Bumrah F12/95,Mohammed Siraj F15/86,Akash Deep F28/79,Prasidh Krishna F12/79,Anshul Kamboj F28/74"),
('New Zealand','#444b57',"Tom Latham B83/20,Devon Conway B81/20,Henry Nicholls B77/20,Rachin Ravindra A83/62,Daryl Mitchell A84/60,Tom Blundell W79/20,Glenn Phillips A78/68,Nathan Smith A55/77,Matt Henry F40/88,Kyle Jamieson F45/84,Michael Rae F12/75,Mitchell Santner A62/79,Will O\u2019Rourke F10/83,Jacob Duffy F22/82,Will Young B77/20,Ajaz Patel S15/80,Zak Foulkes F42/77"),
('Pakistan','#0b7a3b',"Abdullah Fazal B70/20,Azan Awais B71/20,Sameer Minhas B71/20,Babar Azam B83/20,Saud Shakeel B82/30,Salman Ali Agha A81/62,Mohammad Ghazi Ghori W70/20,Saad Baig W69/20,Arafat Minhas A62/70,Mohammad Abbas F15/84,Ali Usman S15/71,Mohammad Suleman F18/68,Mohammad Taha F15/67,Razaullah F15/68,Shan Masood B78/20,Noman Ali S28/84,Sajid Khan S35/81,Khurram Shahzad F28/77,Mohammad Rizwan W82/20,Shaheen Shah Afridi F25/83"),
('South Africa','#00795c',"Aiden Markram B84/45,Ryan Rickelton B80/20,Tony de Zorzi B77/20,Temba Bavuma B84/20,David Bedingham B77/20,Marques Ackerman B74/20,Zubayr Hamza B73/20,Lhuan-dre Pretorius W78/20,Kyle Verreynne W78/20,Wiaan Mulder A77/77,Marco Jansen A66/87,Corbin Bosch A60/79,Simon Harmer S45/85,Keshav Maharaj S38/85,Kagiso Rabada F28/90,Lungi Ngidi F12/82,Anrich Nortje F15/81,Tristan Stubbs B79/30,Dane Paterson F18/80"),
('Sri Lanka','#1f3f99',"Pathum Nissanka B82/20,Pasindu Sooriyabandara B74/20,Dinesh Chandimal B80/20,Kamindu Mendis A84/55,Sonal Dinusha A72/62,Kusal Mendis W81/20,Dhananjaya de Silva A79/66,Anjala Bandara B70/20,Keshara Nuwantha S15/70,Prabath Jayasuriya S25/85,Milan Rathnayake F45/76,Lahiru Kumara F12/77,Asitha Fernando F12/82,Dilshan Madushanka F12/76,Eshan Malinga F12/71,Oshada Fernando B73/20"),
('West Indies','#7a1f3d',"Tagenarine Chanderpaul B73/20,Brandon King B71/20,Kirk McKenzie B69/20,Kavem Hodge A73/52,Shai Hope B78/20,Roston Chase A73/74,Justin Greaves A74/72,Amir Jangoo W71/20,Joshua Da Silva W70/20,Jomel Warrican S22/79,Joshua Bishop S20/70,Keemo Paul A56/72,Shamar Joseph F18/80,Jayden Seales F15/83,Kemar Roach F18/79,Alzarri Joseph F25/79,Alick Athanaze B72/30"),
('Bangladesh','#0a6b4f',"Shadman Islam B73/20,Tanzid Hasan B70/20,Mominul Haque B78/20,Najmul Hossain Shanto B79/20,Mushfiqur Rahim B80/20,Soumya Sarkar B69/35,Amite Hasan B69/20,Litton Das W79/20,Jaker Ali W71/20,Mehidy Hasan Miraz A74/81,Taijul Islam S25/83,Taskin Ahmed F22/79,Hasan Mahmud F20/77,Khaled Ahmed F12/72,Ebadot Hossain F10/72,Musfik Hasan F12/70,Nahid Rana F10/78")]
# long-form regulars who are much better with the red ball than in T20, and format gaps worth stating
ODI="""Rohit Sharma 88/20,Virat Kohli 91/20,Shubman Gill 89/20,Joe Root 87/45,Travis Head 87/50,Steve Smith 84/20,Shai Hope 87/20,Babar Azam 86/20,Daryl Mitchell 87/58,Rachin Ravindra 83/66,Kane Williamson 85/20,Quinton de Kock 86/20,Heinrich Klaasen 87/20,Pathum Nissanka 86/20,Charith Asalanka 84/58,Mitchell Starc 35/89,Josh Hazlewood 15/88,Pat Cummins 42/86,Adam Zampa 24/86,Kuldeep Yadav 25/88,Mohammed Siraj 15/84,Mohammed Shami 22/86,Shaheen Shah Afridi 30/86,Matt Henry 35/87,Maheesh Theekshana 22/85,Keshav Maharaj 35/85,Harry Brook 84/20,Ben Duckett 84/20,KL Rahul 86/20,Shreyas Iyer 86/20,Abhishek Sharma 80/50,Suryakumar Yadav 72/20,Tim David 72/30,Finn Allen 74/20,Temba Bavuma 82/20,Rishabh Pant 80/20,Phil Salt 78/20,Tilak Varma 79/20,Rinku Singh 73/20,Varun Chakaravarthy 12/82,Mitchell Santner 62/84,Jofra Archer 36/86,Kagiso Rabada 28/85,Marco Jansen 66/84,Fakhar Zaman 84/20,Mohammad Rizwan 84/20,Matthew Breetzke 83/20"""
# name, long name, format, home nation, overseas in the XI, overseas in the squad, matches each, final type, month, day, days between rounds
CFG={'IPL':['Indian Premier League','T20','India',4,8,14,4,3,20,4],'HUN':['The Hundred','H','England',4,5,8,3,7,21,3],'SSM':['Super Smash','T20','New Zealand',2,3,10,3,12,26,3],
'BPL':['Bangladesh Premier League','T20','Bangladesh',4,8,10,4,12,26,3],'SA20':['SA20','T20','South Africa',4,7,10,4,1,9,3],'PSL':['Pakistan Super League','T20','Pakistan',4,8,10,4,3,26,3],
'MLC':['Major League Cricket','T20','United States',6,9,10,4,6,18,3],'WIB':['West Indies Breakout League','T20','West Indies',11,20,5,2,4,18,2]}
# first year of each competition's next season
YEAR={'SSM':2026,'BPL':2026}
ORDER=['IPL','HUN','SSM','BPL','SA20','PSL','MLC','WIB']
# women: name, format, home, overseas in side and squad, matches, finals, month, day, gap
WCFG={'WBBL':["Women's Big Bash",'T20','Australia',3,5,10,4,11,9,3],'WPL':["Women's Premier League",'T20','India',4,7,8,3,1,14,3],'WHUN':["Women's Hundred",'H','England',4,6,8,3,7,21,3],'WCPL':['Women\'s Caribbean Premier League','T20','West Indies',4,7,6,2,8,20,3],'WSSM':["Women's Super Smash",'T20','New Zealand',2,3,10,3,12,26,3]}
# domestic: country, first-class name, one-day name, days, matches, month, day
DCFG={'AUS':['Australia','Sheffield Shield','One-Day Cup',4,10,10,4],'ENG1':['England','County Championship Division One','One-Day Cup',4,14,4,3],'ENG2':['England','County Championship Division Two','',4,14,4,3],
'IND':['India','Ranji Trophy','Vijay Hazare Trophy',4,9,10,11],'PAK':['Pakistan','Quaid-e-Azam Trophy','Pakistan One-Day Cup',4,7,11,6],'SA':['South Africa','4-Day Series','One-Day Cup',4,7,10,30],
'NZ':['New Zealand','Plunket Shield','Ford Trophy',4,10,11,5],'WI':['West Indies','West Indies Championship','Super50 Cup',4,10,4,12],'SL':['Sri Lanka','National Super League 4-Day','National Super League One-Day',4,6,3,6],
'BAN':['Bangladesh','National Cricket League','National One-Day League',4,7,10,3],'USA':['United States','Minor League Cricket','',0,7,9,17]}
def table(txt):
    r={}
    for l in txt.strip().split('\n'):
        k,names=l.split(': ',1);t,q=k.split();b,w=map(int,q.split('/'))
        for n in names.split(','):
            tt=t
            if n[-2]=='*':n,tt=n[:-2],n[-1]
            assert n not in r,('rated twice',n);r[n]=(tt,b,b-6 if tt=='A' and t=='B' else w)
    return r
def squads(f):
    out={};cur=None
    for l in open(os.path.join(H,f)):
        l=l.strip()
        if not l or l[0]=='#':continue
        if l[0]=='[':cur=l[1:-1];out[cur]=[];continue
        n,c,pl=[x.strip() for x in l.split('|')];out[cur].append([n,c,[x.strip() for x in pl.split(',')]])
    return out
TIER={'B':((77,20),(72,20),(66,20)),'W':((76,20),(71,20),(65,20)),'A':((74,73),(68,69),(62,64)),'F':((25,79),(20,73),(17,67)),'S':((25,78),(20,72),(17,66))}
def roles():
    """domestic2.txt: squads with a role for everyone. Anyone without a rating anywhere else gets one from his role and tier"""
    out={};made={};cur=None
    for l in open(os.path.join(H,'domestic2.txt')):
        l=l.strip()
        if not l or l[0]=='#':continue
        if l[0]=='[':cur=l[1:-1];out[cur]=[];continue
        n,c,pl=[x.strip() for x in l.split('|')];row=[]
        for g in pl.split(';'):
            if ':' not in g:continue
            t,names=g.split(':')
            for q in names.split(','):
                q=q.strip();k=0 if q[-1]=='+' else 2 if q[-1]=='-' else 1;q=q.rstrip('+-');b,w=TIER[t][k];h=sum(map(ord,q))%5-2
                made.setdefault(q,(t,b+(h if b>40 else 0),w+(h if w>40 else 0)));row.append(q)
        out[cur].append([n,c,row])
    return out,made
# women's one-day domestic: name, country, rounds, finals, month, day
W2={'WAUS':['Australia',12,2,9,24],'WENG':['England',16,3,4,22],'WNZ':['New Zealand',10,2,11,20],'WIND':['India',6,4,12,12],'WPAK':['Pakistan',8,2,11,14],'WSA':['South Africa',10,2,10,10],'WWI':['West Indies',5,2,1,18],'WSL':['Sri Lanka',6,2,3,10],'WBAN':['Bangladesh',6,2,2,10],'WUSA':['United States',6,2,8,20]}
WTIER={'B':(68,20),'W':(66,20),'A':(64,64),'F':(20,69),'S':(20,69)}
def women2(rate):
    """women2.txt: a rating from the women's table where there is one, otherwise a typical one for the role"""
    import random
    L=[];cur=None;rnd=random.Random(5);FN='Aditi,Bella,Chaya,Dilini,Esha,Farzana,Gayani,Hiruni,Isha,Jaya,Kavya,Lamia,Mithila,Nadia,Oshani,Priti,Rumana,Sadia,Tahmina,Yasodha'.split(',');LN='Abeyratne,Banu,Cooray,Dilshan,Ekanayake,Ferdousi,Gomes,Herath,Islam,Jahan,Karim,Liyanage,Munasinghe,Nahar,Parvin,Rashid,Sarkar,Tennakoon,Uddin,Wickrama'.split(',');seen=set()
    for l in open(os.path.join(H,'women2.txt')):
        l=l.strip()
        if not l or l[0]=='#':continue
        if l[0]=='[':
            k,n=l[1:].split('] ');c=W2[k];cur=dict(k=k,n=n,f='OD',home=c[0],os=11,osq=99,rounds=c[1],fin=c[2],m=c[3],d=c[4],gap=4,y=2026 if c[3]>8 else 2027,w=1,dom=1,src='',t=[]);L.append(cur);continue
        if l[0]=='=':cur['src']=l[1:];continue
        n,col,pl=[x.strip() for x in l.split('|')];row=[]
        for g in pl.split(';'):
            t,names=g.split(':')
            for q in names.split(','):
                q=q.strip();r=rate.get(q)
                if not r:b,w=WTIER[t];h=sum(map(ord,q))%7-3;r=(t,b+(h if b>40 else 0),w+(h if w>40 else 0))
                row.append(f"{q} {r[0]}{r[1]}/{r[2]}")
        for r in 'WBBBBBAAFFFSSB':
            if len(row)>=14:break
            if sum(x.split(' ')[-1][0]==r for x in row)>={'W':1,'B':6,'A':3,'F':3,'S':2}[r]:continue
            while True:
                q=rnd.choice(FN)+' '+rnd.choice(LN)
                if q not in seen:break
            seen.add(q);b,w=WTIER[r];row.append(f"{q}^ {r}{b-rnd.randint(0,5) if b>40 else 20}/{w-rnd.randint(0,5) if w>40 else 20}")
        bw=sum(x.split(' ')[-1][0] in'AFS' for x in row)
        if bw<5 or not any(x.split(' ')[-1][0]=='W' for x in row):print('check',cur['k'],n,'bowl',bw,len(row))
        cur['t'].append([n,col,','.join(row)])
    return L
def more(J):
    """women's leagues and domestic sides, added after the men's T20 leagues are in the page"""
    p=os.path.join(H,'..','index.html');rate=table(extra.W);miss=[];L=[];w=squads('women.txt')
    for k,c in WCFG.items():
        T=[]
        for n,col,pl in w[k]:
            row=[]
            for q in pl:
                m=q.rstrip('*');r=rate.get(m)
                if not r:miss.append(m);continue
                row.append(f"{q} {r[0]}{r[1]}/{r[2]}")
            T.append([n,col,','.join(row)]);bw=sum(x.split(' ')[-1][0] in'AFS' for x in row)
            if bw<5 or not any(x.split(' ')[-1][0]=='W' for x in row) or sum('*' not in x for x in row)<11-c[3]:print('check',k,n,'bowl',bw,len(row))
        L.append(dict(k=k,n=c[0],f=c[1],home=c[2],os=c[3],osq=c[4],rounds=c[5],fin=c[6],m=c[7],d=c[8],gap=c[9],y=2026 if k in('WBBL','WSSM') else 2027,w=1,t=T))
    # domestic: known Test ratings first, then the first-class table, then worked out from the T20 rating by the page's own rates()
    fc=table(extra.FC);test={}
    for t in TEST:
        for x in t[2].split(','):
            m=re.match(r"(.+) ([BWAFS])(\d+)/(\d+)$",x);test[m[1]]=(m[2],int(m[3]),int(m[4]))
    d=squads('domestic.txt');raw={}
    guess,made=roles()
    for k in guess:d[k]=guess[k]
    for l in open(os.path.join(H,'squads.txt')):
        if '|' in l and l[0]!='#':a=l.split('|');raw[a[0].strip()]=[x.strip() for x in a[2].split(',')]
    need=set()
    for k in d:
        for t in d[k]:
            if t[2] and t[2][0].startswith('='):t[2]=[x.replace(' (NZ)','') for x in raw[t[2][0].split(':')[1]]]
            t[2]=[ALIAS.get(x,x) for x in t[2]];need|=set(t[2])
    need=[n for n in need if n not in test and n not in fc]
    js="""const h=require('fs').readFileSync(process.argv[1],'utf8');const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});const els={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx})};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.performance={now:()=>0};console.warn=()=>{};eval(h.split('<script>')[1].split('</script>')[0]+';const D=db(),o={};for(const n of JSON.parse(process.argv[2]))if(D.T20[n]){const[b,w]=D.T20[n];o[n]=[D.t[n],...rates(n,{n,t:D.t[n],bat:b,bowl:w}).T]}process.stdout.write(JSON.stringify(o))')"""
    got=json.loads(subprocess.run(['node','-e',js,p,json.dumps(need)],capture_output=True,text=True,check=True).stdout)
    for k,c in DCFG.items():
        T=[]
        for n,col,pl in d[k]:
            row=[]
            for m in pl:
                r=test.get(m) or fc.get(m) or got.get(m) or made.get(m)
                if not r:miss.append(m);continue
                row.append(f"{m} {r[0]}{r[1]}/{r[2]}")
            bw=sum(x.split(' ')[-1][0] in'AFS' for x in row)
            if k!='USA' and (bw<5 or not any(x.split(' ')[-1][0]=='W' for x in row) or len(row)<13):print('check',k,n,'bowl',bw,len(row))
            T.append([n,col,','.join(row)])
        if k=='USA':
            # no published rosters for most sides: made-up players, marked ^, fill each one to 15
            import random
            rnd=random.Random(7);FN='Aarav,Blake,Cody,Dhruv,Elan,Farhan,Garrett,Hari,Imran,Jordan,Kunal,Landon,Mihir,Nolan,Omar,Pranav,Reid,Sahil,Trevor,Usman,Vikram,Wesley,Yash,Zach'.split(',');LN='Ashworth,Bhandari,Calloway,Desrosiers,Ellery,Fairbanks,Gokhale,Hollis,Iyengar,Jamison,Kothari,Lindqvist,Mathur,Nagpal,Oakley,Pendleton,Qureshi,Ramaswamy,Sandoval,Thakkar,Underhill,Venkat,Whitlock,Zaman'.split(',');seen=set()
            for t in T:
                row=[x for x in t[2].split(',') if x]
                for r in 'WBBBBBAAAFFFSSF':
                    if len(row)>=15:break
                    if sum(x.split(' ')[-1][0]==r for x in row)>={'W':1,'B':5,'A':4,'F':4,'S':2}[r]:continue
                    while True:
                        n=rnd.choice(FN)+' '+rnd.choice(LN)
                        if n not in seen:break
                    seen.add(n);v=rnd.randint(60,70);row.append(f"{n}^ {r}{v if r in'BWA' else 20}/{v if r in'AFS' else 20}")
                t[2]=','.join(row)
            L.append(dict(k='USAT',n=c[1],f='T20',home=c[0],dom=1,os=11,osq=99,rounds=c[4],fin=4,m=c[5],d=c[6],gap=3,y=2027,fill=1,t=T));continue
        L.append(dict(k=k+'F',n=c[1],f='FC',home=c[0],dom=1,days=c[3],os=11,osq=99,rounds=c[4],fin=2,m=c[5],d=c[6],gap=9,y=2026 if c[5]>8 else 2027,t=T))
        L.append(dict(k=k+'O',n=c[2],f='OD',home=c[0],dom=1,os=11,osq=99,rounds=max(6,c[4]-3),fin=2,m=c[5],d=c[6]+2,gap=5,y=2026 if c[5]>8 else 2027,src=k+'F',t=[]))
    e=[l for l in L if l['k'] in('ENG1F','ENG2F')]
    for l in L:
        if l['k']=='ENG1O':l['src']='';l['t']=e[0]['t']+e[1]['t'];l['rounds']=9;l['m'],l['d'],l['k'],l['same']=7,24,'ENGO',1
    L[:]=[l for l in L if l['k']!='ENG2O']
    L+=women2(rate)
    print('no rating:',sorted(set(miss)))
    s=open(p).read();i=s.index('/*END LEAGUES*/');s=s[:i]+"// Women's leagues and domestic sides. Added after the internationals so older saves keep their place\nconst LEAGUES2="+J(L)+';\n// birth dates the player data does not have (data/born.txt)\nconst BORN='+J(dict(l.strip().split('|') for l in open(os.path.join(H,'born.txt')) if '|' in l))+';\n'+s[i:];open(p,'w').write(s)
def main():
    p=os.path.join(H,'..','index.html');s=open(p).read();blk=s[s.index('/*PLAYERS*/'):s.index('/*END PLAYERS*/')]
    db={}
    for m in re.finditer(r"([^\",*\[\]]+?)\*? ([BWAFS])(\d+)/(\d+)",blk):db.setdefault(m[1].strip(),(m[2],int(m[3]),int(m[4])))
    rate={}
    for l in RATE.strip().split('\n'):
        k,names=l.split(': ',1);t,r=k.split();b,w=map(int,r.split('/'))
        for n in names.split(','):
            tt=t
            if n[-2]=='*':n,tt=n[:-2],n[-1]
            bb,ww=b,w
            if tt=='A' and t=='B':ww=b-6
            assert n not in rate or rate[n]==(tt,bb,ww),('rated twice',n);rate[n]=(tt,bb,ww)
    rate={n:adjust(n,*r) for n,r in rate.items()}
    teams={};cur=None;miss=[];used=set()
    for l in open(os.path.join(H,'squads.txt')):
        l=l.strip()
        if not l or l[0]=='#':continue
        if l[0]=='[':cur=l[1:-1];teams[cur]=[];continue
        n,c,pl=[x.strip() for x in l.split('|')];row=[]
        for q in pl.split(','):
            q=q.strip();os_='*' if q[-1]=='*' else '';q=q.rstrip('*');q=ALIAS.get(q,q)
            r=db.get(q) or rate.get(q)
            if not r:miss.append(q);continue
            used.add(q);row.append(f"{q.replace(' (Pak)','').replace(' (NZ)','').replace(' (Jam)','')}{os_} {r[0]}{r[1]}/{r[2]}")
        teams[cur].append([n,c,','.join(row)])
    print('no rating:',miss);print('rated but not used:',sorted(set(rate)-used))
    for k in teams:
        for t in teams[k]:
            r=t[2].split(',');bw=sum(x.split(' ')[-1][0] in'AFS' for x in r);wk=sum(x.split(' ')[-1][0]=='W' for x in r);loc=sum('*' not in x for x in r)
            if bw<6 or not wk or loc<11-CFG[k][3] or len(r)<12:print('check',k,t[0],len(r),'bowl',bw,'keep',wk,'local',loc)
    L=[dict(k=k,n=CFG[k][0],f=CFG[k][1],home=CFG[k][2],os=CFG[k][3],osq=CFG[k][4],rounds=CFG[k][5],fin=CFG[k][6],m=CFG[k][7],d=CFG[k][8],gap=CFG[k][9],y=YEAR.get(k,2027),t=teams[k]) for k in ORDER]
    J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    odi={}
    for x in ODI.split(','):
        n,r=x.rsplit(' ',1);odi[n]=list(map(int,r.split('/')))
    js='// Other leagues and the Test sides. Built by data/leagues.py from data/squads.txt\nconst LEAGUES='+J(L)+';\nconst TESTXI='+J([list(t) for t in TEST])+';\nconst ODI='+J(odi)+';\n'
    a,b='/*LEAGUES*/\n','/*END LEAGUES*/'
    if a not in s:s=s.replace('/*END PLAYERS*/\n','/*END PLAYERS*/\n'+a+b+'\n',1)
    i=s.index(a)+len(a);s=s[:i]+js+s[s.index(b):];open(p,'w').write(s);print(len(js),'characters,',sum(len(t[2].split(',')) for l in L for t in l['t']),'squad places')
    more(J)
if __name__=='__main__':main()
