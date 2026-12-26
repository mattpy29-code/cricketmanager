"""Builds the player ratings used in index.html.  Run: python3 data/ratings.py

rating = my baseline estimate, pulled towards what each player's results say.
More innings or wickets means the results count for more.
Sources (read 26 Dec 2026):
  BBL    BBL 2025-26 player table, statz.ai            innings|runs|strike rate|wickets|economy
  ICC    T20I rankings, cricprism.com and iccrankings.in
  WC     2026 T20 World Cup leaders, icccricketschedule.com
  BORN   Wikipedia club pages for the first block; the second block is from general knowledge
Cricket 26's own ratings are NOT used: no readable official list was found.
"""
import json,re,os
from adjust import adjust
BASE={
'BBL':[
('Adelaide Strikers','#1677d2',"Lachie Bangs A58/56,Alex Carey W82,Mark Chapman* B79/45,Mackenzie Harvey B68,Thomas Kelly B67/25,Nathan McAndrew A56/74,Harry Nielsen W64,Mitch Perry F32/68,Lloyd Pope S22/75,Haris Rauf* F22/84,Jason Sangha B71/40,Liam Scott A75/66,Harjas Singh B66,Matt Short A81/70,Ben Stokes* A83/80,Tom Straker F25/62,Henry Thornton F20/75,Jerrssis Wadia A60/62"),
('Brisbane Heat','#00a7a0',"Tom Balkin A40/63,Xavier Bartlett F48/79,Max Bryant B73,Tom Curran* A60/78,Lachlan Hearne B60,Bevon Jacobs* B71,Spencer Johnson F22/80,Usman Khawaja B78,Marnus Labuschagne B76/55,Matt Kuhnemann S30/77,Nathan McSweeney A74/60,Michael Neser A60/78,Oli Patterson F30/60,Jimmy Peirson W69,Matt Renshaw B79/55,Tim Robinson* B73,Callum Vidler F20/67,Hugh Weibgen B66/40,Jack Wildermuth A66/68"),
('Hobart Hurricanes','#7b3fc4',"Marcus Bean B57,Iain Carlisle F22/60,Nikhil Chaudhary A72/66,Tim David B84/40,Nathan Ellis F35/85,Nick Hobson B69,Shai Hope* W82,Rishad Hossain* S40/77,Ben McDermott W78,Riley Meredith F18/79,Mitch Owen A80/62,Will Prestwidge A45/62,Billy Stanlake F12/70,Tim Ward B66,Jake Weatherald B74,Beau Webster A75/70,Adam Zampa S22/86"),
('Melbourne Renegades','#d6202f',"Michael Archer F22/60,Jonny Bairstow* W82,Jason Behrendorff F18/78,Michael Bracewell* A77/74,Josh Brown B74,Harry Dixon B64,Brendan Doggett F18/73,Sam Elliott A45/68,Jake Fraser-McGurk B76,Matt Hennig F22/58,Caleb Jewell B70,Chris Lynn B76,Ben Manenti A45/70,Ollie Peake B71,Mustafizur Rahman* F15/82,Tom Rogers A55/74,Callum Stow S25/64,Will Sutherland A68/74"),
('Melbourne Stars','#1f9d45',"Finn Allen* W84,Austin Anlezark S22/58,Liam Blackford B55,Hilton Cartwright A71/52,Sam Harper W74,Liam Hatcher F15/66,Campbell Kellaway B68/40,Blake Macdonald B63,Glenn Maxwell A83/74,Todd Murphy S25/70,Jamie Overton* A66/80,Craig Overton* A55/72,Peter Siddle F28/75,Mark Steketee F28/73,Marcus Stoinis A82/72,Mitch Swepson S25/74,Tom Whitney F22/58,Thomas Rogers B70"),
('Perth Scorchers','#f26a1b',"Ashton Agar A62/77,Mahli Beardman F15/73,Cooper Connolly A74/72,Brody Couch F22/65,Zak Crawley* B75,Joel Curtis W59,Aneurin Donald* B70,Albert Esterhuysen F20/57,Sam Fanning B63,Aaron Hardie A78/75,Calvin Harrison* A50/67,Mitchell Marsh B87/45,Will Malajczuk A60/58,Lance Morris F15/78,Joel Paris F30/73,Jhye Richardson F40/82,Ashton Turner B77/58,Corey Wasley B57"),
('Sydney Sixers','#e0218a',"Sean Abbott A60/80,Jafer Chohan* S22/68,Joel Davies A68/70,Ollie Davies B71,Ben Dwarshuis F45/80,Jack Edwards A66/76,Chris Jordan* A50/76,Hayden Kerr A62/70,Riley Kingsell A56/55,Fergus O’Neill F40/68,Josh Philippe W78,Corey Rocchiccioli S25/67,Jake Scott A55/56,Tim Seifert* W79,Lachlan Shaw W63,Jordan Silk B70,Steve Smith B86"),
('Sydney Thunder','#8fbf00',"Wes Agar F20/70,Cameron Bancroft B72,Sam Billings* W77,Trent Boult* F22/82,Hugo Burdon S25/57,Lockie Ferguson* F22/82,Matt Gilkes W71,Chris Green A58/74,Ryan Hadley F18/63,Harry Hoekstra F20/56,Sam Konstas B72,Nic Maddinson B69,Aidan O’Connor F28/62,Will Salzmann A57/62,Daniel Sams A64/76,Tanveer Sangha S22/76,David Warner B84")],
'INTL':[
('Australia','#e8b800',"Mitchell Marsh,Xavier Bartlett,Cooper Connolly,Tim David,Ben Dwarshuis,Cameron Green A83/68,Nathan Ellis,Travis Head B88/50,Josh Inglis W84,Matt Kuhnemann,Glenn Maxwell,Matt Renshaw,Marcus Stoinis,Adam Zampa,Steve Smith,Pat Cummins F42/85,Josh Hazlewood F12/88,Matt Short,Aaron Hardie,Mitch Owen,Sean Abbott,Spencer Johnson"),
('England','#c8102e',"Harry Brook B87,Rehan Ahmed A62/75,Jofra Archer F38/87,Tom Banton W78,Jacob Bethell A82/62,Jos Buttler W88,Sam Curran A73/80,Liam Dawson A58/77,Ben Duckett B82,Will Jacks A80/68,Jamie Overton,Adil Rashid S35/87,Phil Salt W87,Josh Tongue F20/78,Luke Wood F25/76,Liam Livingstone A82/70,Jamie Smith W81,Jordan Cox W77,Mark Wood F15/84,Brydon Carse A58/79,Saqib Mahmood F15/79,Reece Topley F12/80"),
('India','#1665d8',"Suryakumar Yadav B85,Abhishek Sharma B91/58,Sanju Samson W86,Tilak Varma B85,Hardik Pandya A84/80,Shivam Dube A80/62,Axar Patel A74/82,Rinku Singh B81,Jasprit Bumrah F15/94,Harshit Rana F30/78,Arshdeep Singh F15/87,Kuldeep Yadav S25/87,Varun Chakaravarthy S12/90,Washington Sundar A66/77,Ishan Kishan W84,Shubman Gill B84,Yashasvi Jaiswal B86,Shreyas Iyer B84,KL Rahul W84,Rishabh Pant W81,Ravi Bishnoi S15/82,Mohammed Siraj F12/82"),
('New Zealand','#444b57',"Mitchell Santner A66/84,Finn Allen,Cole McConchie A64/66,Mark Chapman,Devon Conway W80,Jacob Duffy F18/82,Lockie Ferguson,Matt Henry F35/84,Daryl Mitchell A82/60,Kyle Jamieson F45/78,Jimmy Neesham A74/70,Glenn Phillips A83/68,Rachin Ravindra A78/72,Tim Seifert,Ish Sodhi S28/77,Michael Bracewell,Tim Robinson,Bevon Jacobs,Trent Boult,Adam Milne F20/79,Ben Sears F12/78,Will O’Rourke F10/79"),
('Pakistan','#0b7a3b',"Salman Ali Agha A76/64,Abrar Ahmed S12/84,Babar Azam B79,Faheem Ashraf A60/74,Fakhar Zaman B79,Khawaja Nafay W66,Mohammad Nawaz A64/80,Salman Mirza F15/74,Naseem Shah F25/79,Sahibzada Farhan W82,Saim Ayub A80/70,Shaheen Shah Afridi F35/84,Shadab Khan A68/78,Usman Khan W72,Usman Tariq S15/79,Mohammad Rizwan W81,Haris Rauf,Hasan Nawaz B75,Mohammad Haris W74,Hussain Talat A70/62,Mohammad Wasim F28/78,Sufiyan Muqeem S12/79"),
('South Africa','#00795c',"Aiden Markram A84/62,Corbin Bosch A62/79,Dewald Brevis B84/40,Quinton de Kock W85,Marco Jansen A68/85,George Linde A64/75,Keshav Maharaj S35/82,Kwena Maphaka F15/76,David Miller B83,Lungi Ngidi F15/83,Anrich Nortje F15/80,Kagiso Rabada F30/87,Ryan Rickelton W81,Jason Smith A68/58,Tristan Stubbs B82,Reeza Hendricks B78,Donovan Ferreira W79,Lhuan-dre Pretorius W76,Tony de Zorzi B72,Gerald Coetzee F28/80,Nandre Burger F12/80,Ottneil Baartman F12/79"),
('Sri Lanka','#1f3f99',"Dasun Shanaka A74/64,Pathum Nissanka B84,Kamil Mishara B68,Kusal Mendis W81,Kamindu Mendis A78/62,Kusal Perera W77,Charith Asalanka A77/58,Janith Liyanage B68,Pavan Rathnayake B67,Dushan Hemantha A50/68,Dunith Wellalage A52/78,Maheesh Theekshana S22/83,Dushmantha Chameera F22/81,Matheesha Pathirana F12/83,Eshan Malinga F12/76,Wanindu Hasaranga A62/87,Avishka Fernando B73,Dinesh Chandimal W71,Chamika Karunaratne A62/69,Nuwan Thushara F10/79,Dilshan Madushanka F12/77,Binura Fernando F12/74"),
('West Indies','#7a1f3d',"Shai Hope,Shimron Hetmyer B81,Johnson Charles W74,Roston Chase A72/76,Matthew Forde A48/76,Jason Holder A68/82,Akeal Hosein S40/83,Shamar Joseph F18/78,Brandon King B78,Gudakesh Motie S35/79,Rovman Powell B80/45,Sherfane Rutherford B80,Quentin Sampson B66,Jayden Seales F15/78,Romario Shepherd A76/76,Evin Lewis B78,Kyle Mayers A77/70,Alick Athanaze B68,Amir Jangoo W67,Alzarri Joseph F28/81,Obed McCoy F12/76,Jediah Blades F12/70")]}
BBL="""Finn Allen|11|466|184.2|0|-
David Warner|8|433|154.1|0|-
Sam Harper|10|381|155.5|0|-
Mitchell Marsh|12|360|132.4|0|-
Aaron Hardie|12|339|146.1|12|8.18
Matt Renshaw|10|324|153.6|6|6.85
Ben McDermott|11|322|135.3|0|-
Josh Brown|10|311|150.2|0|-
Liam Scott|10|310|139.0|5|7.58
Nikhil Chaudhary|11|307|153.5|0|4.78
Josh Philippe|12|292|137.1|0|-
Tim Seifert|10|285|148.4|0|-
Matt Short|10|280|132.7|5|7.76
Steve Smith|5|280|172.8|0|-
Marcus Stoinis|8|273|135.8|15|6.99
Ashton Turner|12|243|182.7|3|1.00
Matt Gilkes|10|232|155.7|0|-
Jack Wildermuth|10|222|158.6|10|9.68
Max Bryant|10|222|152.1|0|-
Cooper Connolly|12|209|139.3|15|6.25
Sam Billings|10|204|130.8|0|-
Tim Ward|9|200|136.1|0|-
Babar Azam|10|193|106.0|0|-
Nathan McSweeney|6|193|129.5|0|11.20
Chris Lynn|10|178|134.8|0|-
Thomas Rogers|8|178|127.1|0|-
Campbell Kellaway|9|172|122.9|0|6.86
Mitch Owen|11|166|195.3|4|11.32
Ollie Peake|6|165|146.0|0|-
Jake Fraser-McGurk|10|163|138.1|0|-
Sam Konstas|9|151|110.2|0|-
Beau Webster|4|149|128.4|1|9.00
Joel Davies|8|137|159.3|14|6.10
Jack Edwards|10|133|168.4|19|7.74
Hugh Weibgen|6|131|112.0|0|-
Nic Maddinson|5|128|147.1|0|15.00
Lachlan Shaw|7|123|151.9|0|-
Will Sutherland|10|120|120.0|7|8.81
Jimmy Peirson|8|120|151.9|0|-
Usman Khawaja|3|108|147.9|0|-
Shadab Khan|4|104|125.3|7|8.52
Cameron Bancroft|6|101|101.0|0|-
Tim David|4|98|134.2|0|-
Alex Carey|3|96|157.4|0|-
Rehan Ahmed|8|96|131.5|3|7.80
Hilton Cartwright|7|93|136.8|0|-
Jamie Overton|8|90|113.9|12|6.87
Daniel Sams|10|89|158.9|12|9.66
Josh Inglis|5|87|120.8|0|-
Chris Green|9|84|155.6|4|7.69
Blake Macdonald|4|84|158.5|0|-
Glenn Maxwell|8|76|120.6|2|7.45
Nick Hobson|6|73|125.9|0|-
Sam Curran|3|71|139.2|5|8.47
Xavier Bartlett|8|67|134.0|15|9.01
Mackenzie Harvey|6|61|100.0|0|-
Tom Curran|5|60|187.5|16|7.50
Chris Jordan|9|54|94.7|7|8.33
Jerrssis Wadia|6|52|136.8|2|7.38
Jason Sangha|6|46|86.8|0|-
Ben Dwarshuis|8|40|102.6|16|7.49
Michael Neser|2|36|225.0|2|9.21
Jordan Silk|4|36|81.8|0|-
Luke Wood|6|35|92.1|8|8.98
Jhye Richardson|3|34|121.4|11|8.83
Matt Kuhnemann|5|33|122.2|9|7.54
Ben Manenti|5|31|106.9|3|5.88
Sam Fanning|1|31|129.2|0|-
Hayden Kerr|2|28|103.7|4|9.00
Rishad Hossain|4|27|135.0|15|7.73
Nathan Ellis|5|27|108.0|14|8.56
Ashton Agar|3|26|100.0|4|9.61
Marnus Labuschagne|2|23|95.8|1|7.80
Mitch Swepson|3|22|137.5|8|6.96
Sam Elliott|4|21|84.0|5|6.96
Oli Patterson|2|21|77.8|4|8.52
Joel Paris|4|20|111.1|11|7.77
Will Prestwidge|1|19|146.2|2|10.29
Caleb Jewell|3|18|105.9|0|-
Nathan McAndrew|3|16|177.8|8|10.55
Brendan Doggett|3|13|61.9|1|11.38
Peter Siddle|3|12|133.3|16|7.00
Henry Thornton|1|12|200.0|2|7.70
Tanveer Sangha|3|12|70.6|2|8.16
Adam Zampa|2|11|122.2|6|6.56
Sean Abbott|4|10|90.9|11|6.94
Tom Balkin|3|10|62.5|6|8.02
Billy Stanlake|2|8|200.0|5|8.72
Harry Nielsen|3|7|70.0|0|-
Lloyd Pope|4|7|30.4|15|7.98
Brody Couch|3|5|71.4|5|9.63
Shaheen Shah Afridi|2|4|50.0|2|10.09
Riley Meredith|3|4|80.0|14|9.26
Haris Rauf|3|4|66.7|20|7.89
Jason Behrendorff|2|3|100.0|5|9.04
Callum Stow|1|1|50.0|3|7.10
Wes Agar|0|0|-|7|8.45
Mahli Beardman|1|0|-|13|7.76"""
# Two players are called Tom Rogers. The Stars batter is 'Thomas Rogers' here to keep them apart.
SKIP=set()
ICCBAT={'Abhishek Sharma':893,'Sahibzada Farhan':883,'Ishan Kishan':869,'Dewald Brevis':826,'Mitchell Marsh':804,'Harry Brook':783,'Shai Hope':759,'Jos Buttler':750,'Phil Salt':741,'Pathum Nissanka':709,'Tilak Varma':704,'Tim Seifert':701,'Travis Head':646,'Sherfane Rutherford':634,'Jacob Bethell':626}
ICCBOWL={'Adil Rashid':721,'Abrar Ahmed':695,'Adam Zampa':687}
WCBAT={'Sahibzada Farhan':(76.6,160.3),'Tim Seifert':(46.6,166.3),'Sanju Samson':(80.3,199.4),'Ishan Kishan':(35.2,193.3),'Finn Allen':(49.7,200),'Aiden Markram':(47.7,165.3),'Jacob Bethell':(35,152.2),'Shimron Hetmyer':(41.3,186.5)}
WCBOWL={'Jasprit Bumrah':(14,12.4),'Varun Chakaravarthy':(14,20.5),'Adil Rashid':(13,19.2),'Lungi Ngidi':(12,15.6),'Rachin Ravindra':(12,12.4),'Marco Jansen':(11,21.6),'Maheesh Theekshana':(11,18.6),'Corbin Bosch':(11,17.4),'Dunith Wellalage':(8,24.4),'Usman Tariq':(10,14.1),'Jamie Overton':(9,16.6),'Adam Zampa':(8,14.5),'Romario Shepherd':(6,13.8)}
BORN="""Zak Crawley 1998-02-03,Ashton Agar 1993-10-14,Cooper Connolly 2003-08-22,Aaron Hardie 1999-01-07,Calvin Harrison 1998-04-29,Will Malajczuk 2007-09-23,Mitchell Marsh 1991-10-20,Ashton Turner 1993-01-25,Joel Curtis 1999-11-04,Aneurin Donald 1996-12-20,Mahli Beardman 2005-08-31,Brody Couch 1999-12-05,Lance Morris 1998-03-28,Joel Paris 1992-12-11,Jhye Richardson 1996-09-20,Max Bryant 1999-03-10,Lachlan Hearne 2000-12-19,Bevon Jacobs 2002-05-06,Usman Khawaja 1986-12-18,Nathan McSweeney 1999-03-08,Matt Renshaw 1996-03-28,Tim Robinson 2002-04-28,Hugh Weibgen 2004-10-28,Tom Curran 1995-03-12,Michael Neser 1990-03-29,Jack Wildermuth 1993-09-01,Xavier Bartlett 1998-12-17,Spencer Johnson 1995-12-16,Matt Kuhnemann 1996-09-20,Callum Vidler 2005-10-14,Tim David 1996-03-16,Nick Hobson 1994-08-22,Tim Ward 1998-02-16,Jake Weatherald 1994-11-04,Nikhil Chaudhary 1996-05-04,Mitch Owen 2001-09-16,Beau Webster 1993-12-01,Shai Hope 1993-11-10,Ben McDermott 1994-12-12,Marcus Bean 2004-01-05,Iain Carlisle 2000-01-05,Nathan Ellis 1994-09-22,Riley Meredith 1996-06-21,Will Prestwidge 2002-01-15,Billy Stanlake 1994-11-04,Adam Zampa 1992-03-31,Josh Brown 1993-12-26,Harry Dixon 2005-02-16,Jake Fraser-McGurk 2002-04-11,Caleb Jewell 1997-04-21,Ollie Peake 2006-09-11,Michael Bracewell 1991-02-14,Ben Manenti 1997-03-23,Will Sutherland 1999-10-27,Jonny Bairstow 1989-09-26,Michael Archer 1997-02-28,Jason Behrendorff 1990-04-20,Brendan Doggett 1994-05-03,Sam Elliott 2000-02-18,Tom Rogers 1994-03-03,Callum Stow 2002-08-27,Hilton Cartwright 1992-02-14,Campbell Kellaway 2002-11-01,Glenn Maxwell 1988-10-14,Thomas Rogers 1999-02-07,Marcus Stoinis 1989-08-16,Sam Harper 1996-12-10,Austin Anlezark 2005-06-16,Liam Hatcher 1996-09-17,Haris Rauf 1993-11-07,Peter Siddle 1984-11-25,Mark Steketee 1994-01-17,Mitch Swepson 1993-10-04,Ollie Davies 2000-10-14,Riley Kingsell 2005-09-26,Jordan Silk 1992-04-13,Steve Smith 1989-06-02,Joel Davies 2003-09-11,Jack Edwards 2000-04-19,Chris Jordan 1988-10-04,Hayden Kerr 1996-10-10,Jake Scott 2005-01-10,Josh Philippe 1997-06-01,Tim Seifert 1994-12-14,Lachlan Shaw 2002-12-26,Sean Abbott 1992-02-29,Jafer Chohan 2002-07-11,Ben Dwarshuis 1994-06-23,Fergus O’Neill 2001-01-27,Corey Rocchiccioli 1997-10-08,Sam Konstas 2005-10-02,Nic Maddinson 1991-12-21,David Warner 1986-10-27,Chris Green 1993-10-01,Aidan O’Connor 2006-07-13,Will Salzmann 2003-11-19,Daniel Sams 1992-10-27,Cameron Bancroft 1992-11-19,Sam Billings 1991-06-15,Matt Gilkes 1999-08-21,Trent Boult 1989-07-22,Lockie Ferguson 1991-06-13,Ryan Hadley 1998-11-17,Tanveer Sangha 2001-11-26,Eshan Malinga 2001-02-04,Abhishek Sharma 2000-09-04,Arshdeep Singh 1999-02-05,Washington Sundar 1999-10-05,Sanju Samson 1994-11-11,Axar Patel 1994-01-20,Kuldeep Yadav 1994-12-14,Shivam Dube 1993-06-26"""
BORN2="""Alex Carey 1991-08-27,Mark Chapman 1994-06-27,Mackenzie Harvey 2000-09-18,Nathan McAndrew 1993-07-14,Harry Nielsen 1995-05-03,Mitch Perry 2000-04-27,Lloyd Pope 1999-12-01,Jason Sangha 1999-09-08,Liam Scott 2000-12-12,Matt Short 1995-11-08,Ben Stokes 1991-06-04,Henry Thornton 1996-12-17,Marnus Labuschagne 1994-06-22,Jimmy Peirson 1992-10-13,Chris Lynn 1990-04-10,Mustafizur Rahman 1995-09-06,Rishad Hossain 2002-07-15,Finn Allen 1999-04-22,Todd Murphy 2000-11-15,Jamie Overton 1994-04-10,Craig Overton 1994-04-10,Wes Agar 1997-02-05,Cameron Green 1999-06-03,Travis Head 1993-12-29,Josh Inglis 1995-03-04,Harry Brook 1999-02-22,Rehan Ahmed 2004-08-13,Jofra Archer 1995-04-01,Tom Banton 1998-11-11,Jacob Bethell 2003-10-23,Jos Buttler 1990-09-08,Sam Curran 1998-06-03,Liam Dawson 1990-03-01,Ben Duckett 1994-10-17,Will Jacks 1998-11-21,Adil Rashid 1988-02-17,Phil Salt 1996-08-28,Josh Tongue 1997-11-15,Luke Wood 1995-08-02,Suryakumar Yadav 1990-09-14,Tilak Varma 2002-11-08,Hardik Pandya 1993-10-11,Rinku Singh 1997-10-12,Jasprit Bumrah 1993-12-06,Harshit Rana 2001-12-22,Varun Chakaravarthy 1991-08-29,Ishan Kishan 1998-07-18,Mitchell Santner 1992-02-05,Cole McConchie 1992-01-12,Devon Conway 1991-07-08,Jacob Duffy 1994-08-02,Matt Henry 1991-12-14,Daryl Mitchell 1991-05-20,Kyle Jamieson 1994-12-30,Jimmy Neesham 1990-09-17,Glenn Phillips 1996-12-06,Rachin Ravindra 1999-11-18,Ish Sodhi 1992-10-31,Salman Ali Agha 1993-11-23,Abrar Ahmed 1998-09-11,Babar Azam 1994-10-15,Faheem Ashraf 1994-01-16,Fakhar Zaman 1990-04-10,Mohammad Nawaz 1994-03-21,Naseem Shah 2003-02-15,Sahibzada Farhan 1996-03-06,Saim Ayub 2002-05-24,Shaheen Shah Afridi 2000-04-06,Shadab Khan 1998-10-04,Usman Khan 1995-05-10,Aiden Markram 1994-10-04,Corbin Bosch 1994-09-10,Dewald Brevis 2003-04-29,Quinton de Kock 1992-12-17,Marco Jansen 2000-05-01,George Linde 1991-12-04,Keshav Maharaj 1990-02-07,Kwena Maphaka 2006-04-08,David Miller 1989-06-10,Lungi Ngidi 1996-03-29,Anrich Nortje 1993-11-16,Kagiso Rabada 1995-05-25,Ryan Rickelton 1996-07-11,Tristan Stubbs 2000-08-14,Dasun Shanaka 1991-09-09,Pathum Nissanka 1998-05-18,Kusal Mendis 1995-02-02,Kamindu Mendis 1998-09-30,Kusal Perera 1990-08-17,Charith Asalanka 1997-06-29,Dunith Wellalage 2003-01-09,Maheesh Theekshana 2000-08-01,Dushmantha Chameera 1992-01-11,Matheesha Pathirana 2002-12-18,Shimron Hetmyer 1996-12-26,Johnson Charles 1989-01-14,Roston Chase 1992-03-22,Matthew Forde 2002-04-29,Jason Holder 1991-11-05,Akeal Hosein 1993-04-25,Shamar Joseph 1999-08-31,Brandon King 1994-12-16,Gudakesh Motie 1995-03-29,Rovman Powell 1993-07-23,Sherfane Rutherford 1998-08-15,Jayden Seales 2001-09-10,Romario Shepherd 1994-11-26"""
# Players who can be signed but are not in one of the eight international squads. Ratings are baseline estimates.
WORLD=[
('Australia',"Mitchell Starc F30/87,Scott Boland F12/78,Nathan Lyon S15/75"),
('England',"Alex Hales B80,James Vince B79,Joe Root B78,Jason Roy B77,Dawid Malan B77,Will Smeed B74,Laurie Evans B74,Moeen Ali A74/77,David Willey A62/78,Chris Woakes A58/77,Tymal Mills F10/79"),
('India',"Virat Kohli B86,Rohit Sharma B82,Ruturaj Gaikwad B82,Vaibhav Sooryavanshi B82,Jitesh Sharma W79,Riyan Parag A77/62,Nitish Kumar Reddy A75/66,Prasidh Krishna F12/80"),
('New Zealand',"Kane Williamson B78,Zak Foulkes A52/75"),
('Pakistan',"Imad Wasim A62/78,Hasan Ali F25/77"),
('South Africa',"Heinrich Klaasen W89,Faf du Plessis B80,Rassie van der Dussen B78,Wiaan Mulder A66/74,Tabraiz Shamsi S12/81,Bjorn Fortuin S30/76"),
('West Indies',"Nicholas Pooran W89,Andre Russell A85/79,Sunil Narine A76/87,Kieron Pollard A80/62"),
('Afghanistan',"Rashid Khan A62/91,Rahmanullah Gurbaz W82,Ibrahim Zadran B81,Azmatullah Omarzai A77/78,Mohammad Nabi A72/78,Noor Ahmad S20/85,Mujeeb Ur Rahman S15/83,Fazalhaq Farooqi F10/83,Naveen-ul-Haq F14/80,AM Ghazanfar S15/79,Sediqullah Atal B75,Gulbadin Naib A70/70,Karim Janat A68/68"),
('Bangladesh',"Shakib Al Hasan A73/79,Litton Das W77,Taskin Ahmed F20/80,Towhid Hridoy B76,Tanzid Hasan B75,Parvez Hossain Emon B75,Jaker Ali W73,Mahedi Hasan A55/78,Saif Hassan A74/58,Shoriful Islam F12/77,Tanzim Hasan Sakib F30/77"),
('Zimbabwe',"Sikandar Raza A81/79,Blessing Muzarabani F12/81,Brian Bennett A77/58,Ryan Burl A72/64,Richard Ngarava F22/77,Brad Evans A55/74,Tadiwanashe Marumani W70"),
('Ireland',"Paul Stirling B79,Harry Tector B76,Lorcan Tucker W74,Ross Adair B71,Curtis Campher A70/68,Mark Adair A58/76,Josh Little F12/78,Barry McCarthy F30/74"),
('Scotland',"George Munsey B78,Brandon McMullen A75/68,Richie Berrington B73,Michael Leask A68/68,Mark Watt S35/76,Brad Currie F15/74"),
('Netherlands',"Bas de Leede A72/68,Max O’Dowd B72,Scott Edwards W72,Michael Levitt B71,Roelof van der Merwe A58/73,Paul van Meekeren F20/76,Aryan Dutt S30/71"),
('United States',"Andries Gous W75,Monank Patel W70,Aaron Jones B72,Harmeet Singh A60/72,Saurabh Netravalkar F12/76,Ali Khan F18/73"),
('Nepal',"Dipendra Singh Airee A74/70,Rohit Paudel B70,Kushal Bhurtel B69,Karan KC F38/70"),
('UAE',"Muhammad Waseem B77,Alishan Sharafu B70,Junaid Siddique F15/74"),
('Namibia',"Gerhard Erasmus A75/70,JJ Smit A70/66,Ruben Trumpelmann F30/74")]
BORN3="""Pat Cummins 1993-05-08,Josh Hazlewood 1991-01-08,Mitchell Starc 1990-01-30,Scott Boland 1989-04-11,Nathan Lyon 1987-11-20,Liam Livingstone 1993-08-04,Jamie Smith 2000-07-12,Jordan Cox 2000-10-21,Mark Wood 1990-01-11,Brydon Carse 1995-07-31,Saqib Mahmood 1997-02-25,Reece Topley 1994-02-21,Alex Hales 1989-01-03,James Vince 1991-03-14,Joe Root 1990-12-30,Jason Roy 1990-07-21,Dawid Malan 1987-09-03,Will Smeed 2001-10-26,Laurie Evans 1987-10-12,Moeen Ali 1987-06-18,David Willey 1990-02-28,Chris Woakes 1989-03-02,Tymal Mills 1992-08-12,Shubman Gill 1999-09-08,Yashasvi Jaiswal 2001-12-28,Shreyas Iyer 1994-12-06,KL Rahul 1992-04-18,Rishabh Pant 1997-10-04,Ravi Bishnoi 2000-09-05,Mohammed Siraj 1994-03-13,Virat Kohli 1988-11-05,Rohit Sharma 1987-04-30,Ruturaj Gaikwad 1997-01-31,Vaibhav Sooryavanshi 2011-03-27,Jitesh Sharma 1993-10-22,Riyan Parag 2001-11-10,Nitish Kumar Reddy 2003-05-26,Prasidh Krishna 1996-02-19,Adam Milne 1992-04-13,Ben Sears 1998-02-11,Will O’Rourke 2001-08-06,Kane Williamson 1990-08-08,Zak Foulkes 2002-06-05,Mohammad Rizwan 1992-06-01,Mohammad Haris 2001-03-30,Hussain Talat 1996-02-12,Mohammad Wasim 2001-08-25,Imad Wasim 1988-12-18,Hasan Ali 1994-07-02,Reeza Hendricks 1989-08-14,Donovan Ferreira 1998-07-21,Lhuan-dre Pretorius 2006-03-27,Tony de Zorzi 1997-08-28,Gerald Coetzee 2000-10-02,Nandre Burger 1995-08-11,Ottneil Baartman 1993-03-18,Heinrich Klaasen 1991-07-30,Faf du Plessis 1984-07-13,Rassie van der Dussen 1989-02-07,Wiaan Mulder 1998-02-19,Tabraiz Shamsi 1990-02-18,Bjorn Fortuin 1994-10-21,Wanindu Hasaranga 1997-07-29,Avishka Fernando 1998-04-05,Dinesh Chandimal 1989-11-18,Chamika Karunaratne 1996-05-29,Nuwan Thushara 1994-08-06,Dilshan Madushanka 2000-09-18,Binura Fernando 1995-07-12,Evin Lewis 1991-12-27,Kyle Mayers 1992-09-08,Alick Athanaze 1998-12-07,Alzarri Joseph 1996-11-20,Obed McCoy 1997-01-04,Nicholas Pooran 1995-10-02,Andre Russell 1988-04-29,Sunil Narine 1988-05-26,Kieron Pollard 1987-05-12,Rashid Khan 1998-09-20,Rahmanullah Gurbaz 2001-11-28,Ibrahim Zadran 2001-12-12,Azmatullah Omarzai 2000-03-24,Mohammad Nabi 1985-01-01,Noor Ahmad 2005-01-03,Mujeeb Ur Rahman 2001-03-28,Fazalhaq Farooqi 2000-09-22,Naveen-ul-Haq 1999-09-23,Sediqullah Atal 2001-08-12,Gulbadin Naib 1991-03-16,Karim Janat 1998-08-11,Shakib Al Hasan 1987-03-24,Litton Das 1994-10-13,Taskin Ahmed 1995-04-03,Towhid Hridoy 2000-12-04,Tanzid Hasan 2000-12-01,Jaker Ali 1998-02-22,Mahedi Hasan 1994-12-12,Saif Hassan 1998-10-30,Shoriful Islam 2001-06-03,Tanzim Hasan Sakib 2002-10-20,Sikandar Raza 1986-04-24,Blessing Muzarabani 1996-10-02,Brian Bennett 2003-11-10,Ryan Burl 1994-04-15,Richard Ngarava 1997-12-28,Tadiwanashe Marumani 2002-01-02,Paul Stirling 1990-09-03,Harry Tector 1999-12-06,Lorcan Tucker 1996-09-10,Ross Adair 1994-04-21,Curtis Campher 1999-04-20,Mark Adair 1996-03-27,Josh Little 1999-11-01,Barry McCarthy 1992-09-13,George Munsey 1993-02-21,Brandon McMullen 1999-10-18,Richie Berrington 1987-04-03,Michael Leask 1990-10-29,Mark Watt 1996-07-29,Bas de Leede 1999-11-15,Max O’Dowd 1994-03-04,Scott Edwards 1996-08-23,Roelof van der Merwe 1984-12-31,Paul van Meekeren 1993-01-15,Aryan Dutt 2003-05-12,Monank Patel 1993-05-01,Aaron Jones 1994-10-19,Andries Gous 1993-11-24,Saurabh Netravalkar 1991-10-16,Ali Khan 1990-12-13,Dipendra Singh Airee 2000-01-24,Rohit Paudel 2002-09-02,Kushal Bhurtel 1997-01-22,Karan KC 1991-10-10,Muhammad Waseem 1994-02-12,Gerhard Erasmus 1995-04-11,JJ Smit 1995-11-10,Ruben Trumpelmann 1998-02-01"""
born={}
for block in(BORN,BORN2,BORN3):
    for x in block.split(','):n,d=x.rsplit(' ',1);born[n]=d
stats={}
for l in BBL.splitlines():
    n,i,r,sr,w,e=l.split('|');stats[n]=(int(i),int(r),float(sr) if sr!='-' else 0,int(w),float(e) if e!='-' else 0)
base={}
for comp in(*BASE.values(),[(n,'',x) for n,x in WORLD]):
    for t in comp:
        for x in t[2].split(','):
            m=re.match(r"(.+?)(\*?) ([BWAFS])(\d+)(?:/(\d+))?$",x)
            if m:base[m[1]]=(m[3],int(m[4]),int(m[5] or 20))
# Usual batting position: T20 / first-class. From general knowledge, 0 = rarely plays it. Others are guessed from role.
POS={}
for x in '''Liam Livingstone 5/6,Jamie Smith 2/6,Jordan Cox 4/5,Alex Hales 1/3,James Vince 1/3,Joe Root 3/4,Jason Roy 1/3,Dawid Malan 3/3,Will Smeed 1/4,Moeen Ali 5/7,Shubman Gill 1/3,Yashasvi Jaiswal 1/1,Shreyas Iyer 3/5,KL Rahul 2/1,Rishabh Pant 4/5,Virat Kohli 1/4,Rohit Sharma 1/1,Ruturaj Gaikwad 1/1,Vaibhav Sooryavanshi 1/1,Jitesh Sharma 6/6,Riyan Parag 4/5,Nitish Kumar Reddy 5/6,Kane Williamson 3/3,Mohammad Rizwan 1/5,Hasan Nawaz 4/5,Mohammad Haris 3/6,Reeza Hendricks 1/1,Donovan Ferreira 6/6,Lhuan-dre Pretorius 1/4,Tony de Zorzi 3/2,Heinrich Klaasen 5/6,Faf du Plessis 1/4,Rassie van der Dussen 3/4,Avishka Fernando 1/3,Dinesh Chandimal 4/5,Evin Lewis 1/1,Kyle Mayers 1/6,Alick Athanaze 3/3,Nicholas Pooran 3/5,Andre Russell 6/7,Sunil Narine 1/8,Kieron Pollard 5/6,Rahmanullah Gurbaz 1/3,Ibrahim Zadran 2/1,Azmatullah Omarzai 4/6,Mohammad Nabi 6/6,Sediqullah Atal 3/2,Litton Das 3/6,Towhid Hridoy 4/4,Tanzid Hasan 1/1,Parvez Hossain Emon 1/2,Jaker Ali 5/7,Saif Hassan 3/3,Sikandar Raza 4/6,Brian Bennett 1/1,Ryan Burl 5/6,Tadiwanashe Marumani 1/7,Paul Stirling 1/2,Harry Tector 3/4,Lorcan Tucker 4/6,Ross Adair 1/2,George Munsey 1/1,Brandon McMullen 3/3,Bas de Leede 4/4,Max O’Dowd 1/1,Scott Edwards 5/5,Michael Levitt 1/1,Andries Gous 1/3,Monank Patel 2/3,Muhammad Waseem 1/1,Gerhard Erasmus 4/4,Alex Carey 4/7,Mark Chapman 4/5,Mackenzie Harvey 3/5,Thomas Kelly 5/5,Jason Sangha 4/4,Liam Scott 5/6,Harjas Singh 3/3,Matt Short 1/5,Ben Stokes 4/6,Harry Nielsen 7/7,Nathan McAndrew 8/8,Max Bryant 5/3,Usman Khawaja 1/1,Marnus Labuschagne 3/3,Nathan McSweeney 3/2,Matt Renshaw 3/1,Jimmy Peirson 7/7,Tim Robinson 1/3,Bevon Jacobs 5/5,Hugh Weibgen 3/3,Jack Wildermuth 6/7,Michael Neser 8/8,Tom Curran 7/8,Lachlan Hearne 4/4,Tim David 5/0,Nick Hobson 6/5,Shai Hope 3/4,Ben McDermott 3/4,Mitch Owen 1/6,Tim Ward 1/1,Jake Weatherald 2/1,Beau Webster 4/6,Nikhil Chaudhary 5/7,Jonny Bairstow 1/5,Michael Bracewell 6/7,Josh Brown 1/3,Harry Dixon 2/1,Jake Fraser-McGurk 3/4,Caleb Jewell 3/1,Chris Lynn 1/4,Ollie Peake 5/4,Will Sutherland 7/7,Ben Manenti 7/7,Finn Allen 1/2,Hilton Cartwright 5/4,Sam Harper 3/7,Campbell Kellaway 4/1,Blake Macdonald 5/5,Glenn Maxwell 4/6,Marcus Stoinis 5/6,Jamie Overton 7/8,Craig Overton 8/8,Thomas Rogers 2/3,Ashton Agar 7/8,Cooper Connolly 3/5,Zak Crawley 1/1,Joel Curtis 6/7,Aneurin Donald 1/5,Sam Fanning 3/1,Aaron Hardie 4/5,Mitchell Marsh 1/4,Ashton Turner 5/5,Joel Davies 6/7,Ollie Davies 4/5,Jack Edwards 6/6,Josh Philippe 1/7,Tim Seifert 1/5,Lachlan Shaw 5/7,Jordan Silk 5/5,Steve Smith 2/4,Sean Abbott 7/8,Hayden Kerr 7/7,Cameron Bancroft 3/1,Sam Billings 5/6,Matt Gilkes 2/1,Sam Konstas 2/1,Nic Maddinson 4/4,David Warner 1/1,Chris Green 7/7,Daniel Sams 6/7,Cameron Green 4/6,Travis Head 1/5,Josh Inglis 3/6,Harry Brook 4/5,Tom Banton 5/4,Jacob Bethell 3/3,Jos Buttler 2/7,Sam Curran 6/7,Liam Dawson 7/7,Ben Duckett 1/1,Will Jacks 6/7,Phil Salt 1/3,Rehan Ahmed 7/3,Suryakumar Yadav 4/4,Abhishek Sharma 1/2,Sanju Samson 1/4,Tilak Varma 3/4,Hardik Pandya 5/7,Shivam Dube 6/5,Axar Patel 7/7,Rinku Singh 6/5,Washington Sundar 7/7,Ishan Kishan 2/6,Mitchell Santner 7/7,Cole McConchie 6/6,Devon Conway 1/2,Daryl Mitchell 4/5,Kyle Jamieson 8/8,Jimmy Neesham 6/6,Glenn Phillips 4/6,Rachin Ravindra 3/4,Salman Ali Agha 3/7,Babar Azam 3/4,Faheem Ashraf 7/8,Fakhar Zaman 4/1,Khawaja Nafay 4/5,Mohammad Nawaz 6/7,Sahibzada Farhan 1/1,Saim Ayub 2/1,Shadab Khan 7/7,Usman Khan 5/4,Aiden Markram 1/1,Corbin Bosch 8/8,Dewald Brevis 4/5,Quinton de Kock 2/7,Marco Jansen 7/7,George Linde 7/7,David Miller 5/0,Ryan Rickelton 3/2,Jason Smith 6/5,Tristan Stubbs 5/4,Dasun Shanaka 6/7,Pathum Nissanka 1/1,Kamil Mishara 2/3,Kusal Mendis 3/6,Kamindu Mendis 5/5,Kusal Perera 2/5,Charith Asalanka 4/5,Janith Liyanage 6/6,Pavan Rathnayake 4/5,Dunith Wellalage 8/8,Shimron Hetmyer 4/5,Johnson Charles 1/4,Roston Chase 4/5,Matthew Forde 9/8,Jason Holder 7/7,Brandon King 1/3,Rovman Powell 5/6,Sherfane Rutherford 5/5,Quentin Sampson 5/5,Romario Shepherd 7/8'''.split(','):
    n,v=x.rsplit(' ',1);POS[n]=[int(i) for i in v.split('/')]
# Playing style, from general knowledge. Others are guessed from role and rating in the game.
BATT=dict(PO='Finn Allen,Mitchell Marsh,Travis Head,Phil Salt,Abhishek Sharma,Josh Brown,Mitch Owen,Matt Short,Josh Philippe,Jake Fraser-McGurk,Tim Seifert,Chris Lynn,Jonny Bairstow,Will Jacks,Saim Ayub,Sahibzada Farhan,Fakhar Zaman,Quinton de Kock,Aiden Markram,Kusal Mendis,Pathum Nissanka,Johnson Charles,Brandon King,Tim Robinson,Matt Gilkes,Ishan Kishan,Sanju Samson,Jos Buttler,Ben Duckett,Kusal Perera,Ryan Rickelton,Aneurin Donald',
SM='Tim David,Ashton Turner,Rinku Singh,David Miller,Romario Shepherd,Rovman Powell,Daniel Sams,Hardik Pandya,Tom Curran,Sherfane Rutherford,Dasun Shanaka,Max Bryant,Shivam Dube,Jamie Overton,Tristan Stubbs',
FI='Marcus Stoinis,Jordan Silk,Nick Hobson,Jack Wildermuth,Jimmy Neesham,Jack Edwards,Michael Bracewell,Axar Patel,Daryl Mitchell,Jason Holder,Sam Billings,Hilton Cartwright,Chris Green,Will Sutherland,Lachlan Shaw,Jimmy Peirson,Cooper Connolly,Charith Asalanka',
AN='Steve Smith,David Warner,Usman Khawaja,Babar Azam,Matt Renshaw,Caleb Jewell,Cameron Bancroft,Shai Hope,Marnus Labuschagne,Nathan McSweeney,Devon Conway,Ben McDermott,Tim Ward,Salman Ali Agha,Kamindu Mendis,Roston Chase,Campbell Kellaway,Sam Konstas,Jason Sangha,Zak Crawley,Thomas Rogers',
SP='Glenn Maxwell,Aaron Hardie,Nikhil Chaudhary,Sam Harper,Shimron Hetmyer,Dewald Brevis,Mark Chapman,Glenn Phillips,Ollie Davies,Nic Maddinson,Tilak Varma',
ST='Harry Brook,Suryakumar Yadav,Jacob Bethell,Cameron Green,Josh Inglis,Alex Carey,Liam Scott,Ben Stokes,Rachin Ravindra,Beau Webster,Jake Weatherald,Ollie Peake,Tom Banton')
BOWT=dict(DE='Nathan Ellis,Jasprit Bumrah,Haris Rauf,Arshdeep Singh,Mustafizur Rahman,Chris Jordan,Matheesha Pathirana,Peter Siddle,Daniel Sams,Sean Abbott,Sam Curran,Lungi Ngidi,Tom Curran,Marcus Stoinis,Ben Dwarshuis,Romario Shepherd,Luke Wood,Tom Rogers',
NB='Trent Boult,Jason Behrendorff,Jhye Richardson,Xavier Bartlett,Matt Henry,Shaheen Shah Afridi,Joel Paris,Jofra Archer,Marco Jansen,Michael Neser,Jacob Duffy,Henry Thornton,Fergus O’Neill,Dushmantha Chameera,Jayden Seales,Faheem Ashraf,Mark Steketee,David Payne,Salman Mirza,Naseem Shah,Craig Overton',
XP='Lance Morris,Spencer Johnson,Riley Meredith,Mahli Beardman,Lockie Ferguson,Anrich Nortje,Shamar Joseph,Kwena Maphaka,Callum Vidler,Billy Stanlake,Kagiso Rabada,Brendan Doggett,Eshan Malinga,Josh Tongue',
EN='Jamie Overton,Will Sutherland,Jack Edwards,Aaron Hardie,Liam Hatcher,Harshit Rana,Corbin Bosch,Kyle Jamieson,Cameron Green,Jason Holder,Nathan McAndrew,Wes Agar,Hardik Pandya,Matthew Forde,Ben Stokes',
LS='Adam Zampa,Adil Rashid,Lloyd Pope,Tanveer Sangha,Mitch Swepson,Rishad Hossain,Rehan Ahmed,Ish Sodhi,Shadab Khan,Jafer Chohan,Kuldeep Yadav,Dushan Hemantha,Calvin Harrison',
FS='Ashton Agar,Matt Kuhnemann,Axar Patel,Mitchell Santner,Akeal Hosein,Joel Davies,Cooper Connolly,Chris Green,Glenn Maxwell,Todd Murphy,Liam Dawson,Keshav Maharaj,Washington Sundar,Mohammad Nawaz,Gudakesh Motie,Dunith Wellalage,George Linde,Michael Bracewell,Roston Chase,Ben Manenti,Matt Short,Corey Rocchiccioli,Callum Stow,Jerrssis Wadia,Rachin Ravindra,Austin Anlezark,Hugo Burdon',
MY='Varun Chakaravarthy,Maheesh Theekshana,Usman Tariq,Abrar Ahmed')
sty=lambda d:{n:k for k,v in d.items() for n in v.split(',')}
BT,WT=sty(BATT),sty(BOWT)
def pos(n,t,b):
    if n in POS:return POS[n]
    if t in'BW':return[4,4] if t=='B' else[6,7]
    if t=='A':return[6,6] if b>=62 else[7,7] if b>=54 else[8,8]
    return[8,8] if b>=42 else[9,9] if b>=30 else[10,10] if b>=20 else[11,11]
clamp=lambda v,a,b:max(a,min(b,v))
out={};form={}
for n,(t,bat,bowl) in base.items():
    b,w=float(bat),float(bowl);f=[]
    s=stats.get(n) if n not in SKIP else None
    if s:
        i,r,sr,wk,ec=s
        if i>=2 and sr:                          # runs per innings and scoring speed
            z=.55*(r/i-19)/10+.45*(sr-138)/20
            if t in'BWA':k=i/(i+18);b+=k*(clamp(74+9*z,50,95)-b);f.append(z)
            else:k=i/(i+14);b+=k*(clamp(50+9*z,10,62)-b)
        if wk>=2 and ec:                         # wickets and economy
            z=.6*(8.6-ec)/1.2+.4*(wk-7)/6;k=wk/(wk+20);w+=k*(clamp(75+8*z,50,93)-w)
            if t in'AFS':f.append(z)
    if n in ICCBAT:b+=.5*(82+(ICCBAT[n]-626)*.043-b)
    if n in ICCBOWL:w+=.5*(89+(ICCBOWL[n]-687)*.05-w)
    if n in WCBAT:a,sr=WCBAT[n];b+=.25*(clamp(74+9*(.55*(a-24)/12+.45*(sr-140)/20),70,96)-b);f.append(.8)
    if n in WCBOWL:wk,a=WCBOWL[n];w+=.25*(clamp(76+7*(.5*(24-a)/7+.5*(wk-6)/4),70,96)-w);f.append(.8)
    out[n]=adjust(n,t,round(clamp(b,5,95)),round(clamp(w,5,95)))
    form[n]=round(clamp(50+13*(sum(f)/len(f)),15,88)) if f else 50
def club(t):
    rows=[]
    for x in t[2].split(','):
        n=re.sub(r"( [BWAFS]\d+(/\d+)?)$",'',x);star='*' if n.endswith('*') else '';n=n.rstrip('*');T,b,w=out[n];rows.append(f"{n}{star} {T}{b}/{w}")
    return[t[0],t[1],','.join(rows)]
if __name__=='__main__':
    js='const BBL='+json.dumps([club(t) for t in BASE['BBL']],ensure_ascii=False)+';\nconst INTL='+json.dumps([club(t) for t in BASE['INTL']],ensure_ascii=False)+';\n// Everyone else in the world who can be signed\nconst WORLD='+json.dumps([[n,'',club((n,'',x))[2]] for n,x in WORLD],ensure_ascii=False)+';\n// name: [born, starting form out of 100, usual batting position in T20s, in first-class, batting style, bowling style]\nconst INFO='+json.dumps({n:[born.get(n,''),form[n],*pos(n,out[n][0],out[n][1]),BT.get(n,''),WT.get(n,'')] for n in out},ensure_ascii=False,separators=(',',':'))+';\n'
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html');s=open(p).read()
    a,b='/*PLAYERS*/\n','/*END PLAYERS*/';i=s.index(a)+len(a);s=s[:i]+js+s[s.index(b):];open(p,'w').write(s)
    print(len(out),'players,',sum(n in stats for n in out),'with BBL stats,',sum(n not in born for n in out),'without a birth date')
