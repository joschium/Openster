// Songliste: Interpret|JJS Titel  (JJ = Jahr, S = 1 leicht, 2 mittel, 3 schwer)
const SONGS=`
#Pop
ABBA|741 Waterloo|751 Mamma Mia|751 SOS|761 Dancing Queen|761 Money, Money, Money|762 Fernando|771 Knowing Me, Knowing You|772 The Name of the Game|781 Take a Chance on Me|791 Gimme! Gimme! Gimme!|792 Chiquitita|801 Super Trouper|801 The Winner Takes It All|812 One of Us|822 The Day Before You Came|733 Ring Ring|753 I Do, I Do, I Do, I Do, I Do|792 Voulez-Vous
The Beatles|631 She Loves You|631 I Want to Hold Your Hand|641 A Hard Day's Night|642 Can't Buy Me Love|651 Help!|651 Yesterday|661 Yellow Submarine|662 Paperback Writer|671 All You Need Is Love|681 Hey Jude|691 Come Together|692 Get Back|701 Let It Be|672 Penny Lane|673 Strawberry Fields Forever
The Beach Boys|662 Good Vibrations|642 I Get Around|633 Surfin' U.S.A.|663 God Only Knows|881 Kokomo
The Monkees|661 I'm a Believer|672 Daydream Believer
Simon & Garfunkel|652 The Sound of Silence|682 Mrs. Robinson|701 Bridge Over Troubled Water|692 The Boxer
The Mamas & the Papas|651 California Dreamin'|663 Monday, Monday
The Turtles|671 Happy Together
The Archies|691 Sugar, Sugar
Tom Jones|651 It's Not Unusual|682 Delilah|881 Kiss|991 Sex Bomb
Roy Orbison|641 Oh, Pretty Woman|893 California Blue
Nancy Sinatra|661 These Boots Are Made for Walkin'
Scott McKenzie|671 San Francisco
Dusty Springfield|683 Son of a Preacher Man
Neil Diamond|691 Sweet Caroline|723 Song Sung Blue
Elton John|702 Your Song|721 Rocket Man|732 Crocodile Rock|742 Don't Let the Sun Go Down on Me|831 I'm Still Standing|832 I Guess That's Why They Call It the Blues|852 Nikita|941 Can You Feel the Love Tonight|971 Candle in the Wind 1997|211 Cold Heart
Bee Gees|671 Massachusetts|771 How Deep Is Your Love|771 Stayin' Alive|781 Night Fever|871 You Win Again|682 Words|792 Tragedy
Boney M.|761 Daddy Cool|771 Ma Baker|772 Belfast|781 Rivers of Babylon|781 Rasputin|782 Mary's Boy Child
Carpenters|732 Yesterday Once More|703 Close to You|732 Top of the World
Smokie|751 If You Think You Know How to Love Me|761 Living Next Door to Alice|752 Don't Play Your Rock 'n' Roll to Me|773 It's Your Life|782 Mexican Girl
Middle of the Road|711 Chirpy Chirpy Cheep Cheep
George Harrison|701 My Sweet Lord
John Lennon|711 Imagine|803 Woman
Paul McCartney|773 Mull of Kintyre|832 Pipes of Peace
Billy Joel|732 Piano Man|833 Uptown Girl|891 We Didn't Start the Fire
Phil Collins|811 In the Air Tonight|822 You Can't Hurry Love|842 Against All Odds|881 A Groovy Kind of Love|891 Another Day in Paradise|851 Sussudio|993 You'll Be in My Heart
Michael Jackson|822 Thriller|821 Billie Jean|821 Beat It|871 Bad|872 The Way You Make Me Feel|871 Smooth Criminal|911 Black or White|921 Heal the World|951 Earth Song|961 They Don't Care About Us|792 Don't Stop 'Til You Get Enough|952 You Are Not Alone|012 You Rock My World|873 Dirty Diana
Madonna|841 Like a Virgin|842 Material Girl|851 Into the Groove|861 Papa Don't Preach|862 True Blue|871 La Isla Bonita|891 Like a Prayer|892 Express Yourself|901 Vogue|981 Frozen|982 Ray of Light|001 Music|012 Don't Tell Me|051 Hung Up|842 Holiday|083 4 Minutes
Prince|841 When Doves Cry|841 Purple Rain|861 Kiss|822 1999
Whitney Houston|851 How Will I Know|851 Saving All My Love for You|871 I Wanna Dance with Somebody|921 I Will Always Love You|882 One Moment in Time|982 My Love Is Your Love
George Michael|841 Careless Whisper|872 Faith|962 Jesus to a Child|982 Outside|902 Freedom! '90
Wham!|831 Wake Me Up Before You Go-Go|841 Last Christmas|822 Young Guns|861 I'm Your Man|833 Club Tropicana
a-ha|851 Take On Me|852 The Sun Always Shines on T.V.|862 Hunting High and Low|001 Summer Moved On|872 The Living Daylights|883 Stay on These Roads
Cyndi Lauper|831 Girls Just Want to Have Fun|831 Time After Time|862 True Colors
Culture Club|831 Karma Chameleon|821 Do You Really Want to Hurt Me
Duran Duran|822 Hungry Like the Wolf|843 The Reflex|852 A View to a Kill|932 Ordinary World
Spandau Ballet|831 True|832 Gold
Alphaville|841 Big in Japan|841 Forever Young|862 Sounds Like a Melody
Modern Talking|851 You're My Heart, You're My Soul|851 Cheri, Cheri Lady|852 You Can Win If You Want|861 Brother Louie|862 Atlantis Is Calling|983 You're My Heart, You're My Soul '98
Sandra|851 (I'll Never Be) Maria Magdalena|862 In the Heat of the Night
C.C. Catch|863 Cause You Are Young
Bananarama|862 Venus|833 Cruel Summer
Rick Astley|871 Never Gonna Give You Up|872 Together Forever
Kylie Minogue|871 I Should Be So Lucky|872 The Loco-Motion|001 Spinning Around|011 Can't Get You Out of My Head|032 Slow|103 All the Lovers
Lionel Richie|831 All Night Long|841 Hello|852 Say You, Say Me|861 Dancing on the Ceiling
Tears for Fears|851 Shout|851 Everybody Wants to Rule the World
Pet Shop Boys|851 West End Girls|871 It's a Sin|881 Always on My Mind|931 Go West
Fine Young Cannibals|892 She Drives Me Crazy
Simply Red|851 Holding Back the Years|912 Stars|892 If You Don't Know Me by Now|952 Fairground
Jennifer Rush|851 The Power of Love
Spice Girls|961 Wannabe|961 Say You'll Be There|962 2 Become 1|972 Spice Up Your Life|982 Viva Forever|972 Who Do You Think You Are
Backstreet Boys|961 Quit Playing Games|971 Everybody|971 As Long as You Love Me|991 I Want It That Way|992 Larger Than Life|002 Shape of My Heart|962 I'll Never Break Your Heart
*NSYNC|002 Bye Bye Bye|012 Girlfriend|983 Tearin' Up My Heart
Take That|952 Back for Good|932 Relight My Fire|061 Patience|962 How Deep Is Your Love
Britney Spears|981 ...Baby One More Time|001 Oops!... I Did It Again|011 I'm a Slave 4 U|031 Toxic|081 Womanizer|992 (You Drive Me) Crazy|042 Everytime|111 Till the World Ends
Christina Aguilera|991 Genie in a Bottle|022 Beautiful|021 Dirrty|992 What a Girl Wants|103 Not Myself Tonight
Natalie Imbruglia|971 Torn
Hanson|971 MMMBop
Cher|981 Believe|892 If I Could Turn Back Time|992 Strong Enough
Céline Dion|971 My Heart Will Go On|962 Because You Loved Me|943 The Power of Love
Mariah Carey|941 All I Want for Christmas Is You|931 Hero|902 Vision of Love|052 We Belong Together|942 Without You
Robbie Williams|971 Angels|981 Millennium|001 Rock DJ|012 Eternity|981 Let Me Entertain You|021 Feel|012 Better Man|052 Tripping|132 Candy
Ronan Keating|992 When You Say Nothing at All|002 Life Is a Rollercoaster
Westlife|993 Swear It Again|012 Uptown Girl
No Angels|011 Daylight in Your Eyes|012 There Must Be an Angel|023 Something About Us
Bro'Sis|012 I Believe
Sasha|982 If You Believe|003 Chemical Reaction
Jeanette|002 Go Back
Sarah Connor|012 From Sarah with Love|012 Let's Get Back to Bed, Boy
Dido|001 Thank You|032 White Flag
Nelly Furtado|001 I'm Like a Bird|061 Maneater|061 All Good Things|061 Say It Right|062 Promiscuous
Anastacia|001 I'm Outta Love|021 Paid My Dues|041 Left Outside Alone|042 Sick and Tired
Shakira|011 Whenever, Wherever|061 Hips Don't Lie|101 Waka Waka|052 La Tortura
Avril Lavigne|021 Complicated|022 Sk8er Boi|072 Girlfriend
Kelly Clarkson|041 Since U Been Gone|042 Breakaway|111 Stronger
Gwen Stefani|042 What You Waiting For?|061 The Sweet Escape|052 Hollaback Girl
Pink|012 Get the Party Started|081 So What|102 Raise Your Glass|121 Try|061 Who Knew|102 Perfect
James Blunt|041 You're Beautiful|051 Goodbye My Lover|071 1973
Daniel Powter|051 Bad Day
Mika|071 Grace Kelly|071 Relax, Take It Easy
Katy Perry|081 I Kissed a Girl|081 Hot n Cold|101 California Gurls|101 Firework|131 Roar|132 Dark Horse|102 Teenage Dream
Lady Gaga|081 Just Dance|081 Poker Face|091 Bad Romance|111 Born This Way|182 Shallow|092 Paparazzi|092 Alejandro
Leona Lewis|071 Bleeding Love
Duffy|081 Mercy
Amy Winehouse|061 Rehab|072 Valerie|063 Back to Black
Adele|101 Rolling in the Deep|111 Someone Like You|121 Skyfall|151 Hello|082 Chasing Pavements|112 Set Fire to the Rain|211 Easy on Me
Bruno Mars|101 Just the Way You Are|101 Grenade|121 Locked Out of Heaven|131 When I Was Your Man|111 The Lazy Song|161 24K Magic|211 Leave the Door Open
Taylor Swift|082 Love Story|121 We Are Never Ever Getting Back Together|141 Shake It Off|142 Blank Space|172 Look What You Made Me Do|191 Cruel Summer|221 Anti-Hero
Ed Sheeran|112 The A Team|141 Thinking Out Loud|171 Shape of You|171 Perfect|171 Castle on the Hill|172 Galway Girl|211 Bad Habits|212 Shivers
One Direction|111 What Makes You Beautiful|132 Story of My Life|122 Live While We're Young
Justin Bieber|102 Baby|151 Sorry|151 Love Yourself|211 Peaches
Miley Cyrus|091 Party in the U.S.A.|131 Wrecking Ball|231 Flowers|132 We Can't Stop
Rihanna|052 Pon de Replay|071 Umbrella|061 SOS|071 Don't Stop the Music|101 Only Girl|111 We Found Love|121 Diamonds|092 Russian Roulette
Sia|141 Chandelier|161 Cheap Thrills|152 Elastic Heart
Pharrell Williams|131 Happy
Mark Ronson|141 Uptown Funk
Harry Styles|221 As It Was|171 Sign of the Times|192 Watermelon Sugar
Dua Lipa|171 New Rules|191 Don't Start Now|201 Levitating|232 Houdini
Billie Eilish|191 Bad Guy|232 What Was I Made For?|242 Birds of a Feather
Olivia Rodrigo|211 Drivers License|212 Good 4 U
Lewis Capaldi|181 Someone You Loved|192 Before You Go
Shawn Mendes|151 Stitches|171 There's Nothing Holdin' Me Back
Sam Smith|141 Stay with Me|221 Unholy
Meghan Trainor|141 All About That Bass
Carly Rae Jepsen|111 Call Me Maybe
Gotye|111 Somebody That I Used to Know
Rag'n'Bone Man|161 Human
Tones and I|191 Dance Monkey
The Weeknd|191 Blinding Lights|161 Starboy|152 Can't Feel My Face|202 Save Your Tears
Sabrina Carpenter|241 Espresso|242 Please Please Please
Chappell Roan|243 Good Luck, Babe!
Benson Boone|241 Beautiful Things
#Rock
The Rolling Stones|651 (I Can't Get No) Satisfaction|661 Paint It Black|682 Jumpin' Jack Flash|731 Angie|811 Start Me Up|692 Honky Tonk Women|712 Brown Sugar|782 Miss You|943 Love Is Strong
The Who|652 My Generation|713 Baba O'Riley
The Kinks|642 You Really Got Me|703 Lola
The Animals|641 The House of the Rising Sun
The Doors|672 Light My Fire|713 Riders on the Storm
Jimi Hendrix|672 Hey Joe|683 All Along the Watchtower|673 Purple Haze
Steppenwolf|681 Born to Be Wild
Creedence Clearwater Revival|691 Proud Mary|691 Bad Moon Rising|702 Have You Ever Seen the Rain|693 Fortunate Son
Deep Purple|721 Smoke on the Water
Led Zeppelin|711 Stairway to Heaven|692 Whole Lotta Love
Queen|741 Killer Queen|751 Bohemian Rhapsody|762 Somebody to Love|771 We Will Rock You|771 We Are the Champions|781 Don't Stop Me Now|791 Crazy Little Thing Called Love|801 Another One Bites the Dust|811 Under Pressure|841 Radio Ga Ga|841 I Want to Break Free|862 A Kind of Magic|891 I Want It All|912 The Show Must Go On|863 Friends Will Be Friends|842 Hammer to Fall
David Bowie|692 Space Oddity|772 "Heroes"|831 Let's Dance|803 Ashes to Ashes|722 Starman
Status Quo|771 Rockin' All Over the World|861 In the Army Now|793 Whatever You Want
Sweet|731 The Ballroom Blitz|732 Block Buster!|752 Fox on the Run
Slade|733 Cum On Feel the Noize
Fleetwood Mac|771 Go Your Own Way|771 Dreams|872 Everywhere|872 Little Lies
Eagles|761 Hotel California|723 Take It Easy
Lynyrd Skynyrd|741 Sweet Home Alabama
AC/DC|791 Highway to Hell|801 Back in Black|902 Thunderstruck|802 You Shook Me All Night Long|813 For Those About to Rock
Dire Straits|782 Sultans of Swing|851 Money for Nothing|852 Walk of Life|853 Brothers in Arms
The Police|782 Roxanne|831 Every Breath You Take|792 Message in a Bottle
Sting|872 Englishman in New York|932 Fields of Gold
Supertramp|792 The Logical Song|773 Give a Little Bit
Toto|821 Africa|822 Rosanna|782 Hold the Line
Survivor|821 Eye of the Tiger
Europe|861 The Final Countdown|862 Carrie
Bon Jovi|861 Livin' on a Prayer|861 You Give Love a Bad Name|001 It's My Life|922 Keep the Faith|942 Always|883 Bad Medicine
Guns N' Roses|871 Sweet Child o' Mine|872 Welcome to the Jungle|911 November Rain|872 Paradise City
Bryan Adams|841 Summer of '69|911 (Everything I Do) I Do It for You|842 Run to You|962 18 til I Die
Scorpions|901 Wind of Change|841 Rock You Like a Hurricane|842 Still Loving You|913 Send Me an Angel
U2|831 Sunday Bloody Sunday|871 With or Without You|871 Where the Streets Have No Name|842 Pride|912 One|001 Beautiful Day|042 Vertigo
Bruce Springsteen|841 Born in the U.S.A.|841 Dancing in the Dark|751 Born to Run|942 Streets of Philadelphia
Joan Jett & the Blackhearts|811 I Love Rock 'n' Roll
Billy Idol|833 Rebel Yell|842 Flesh for Fantasy
ZZ Top|832 Gimme All Your Lovin'
Genesis|912 I Can't Dance|862 Invisible Touch
Roxette|881 The Look|891 Listen to Your Heart|901 It Must Have Been Love|911 Joyride|882 Dressed for Success|922 How Do You Do!
Van Halen|841 Jump
Nirvana|911 Smells Like Teen Spirit|912 Come as You Are|933 Heart-Shaped Box
R.E.M.|911 Losing My Religion|922 Everybody Hurts|912 Shiny Happy People
4 Non Blondes|921 What's Up?
The Cranberries|941 Zombie|922 Linger|933 Ode to My Family
Oasis|951 Wonderwall|952 Don't Look Back in Anger|943 Live Forever
Radiohead|921 Creep|973 Karma Police
Alanis Morissette|951 Ironic|953 You Oughta Know
Aerosmith|981 I Don't Want to Miss a Thing|932 Crazy|872 Dude (Looks Like a Lady)
Red Hot Chili Peppers|911 Under the Bridge|991 Californication|021 Can't Stop|061 Dani California|992 Otherside|021 By the Way
Green Day|943 Basket Case|041 Boulevard of Broken Dreams|042 American Idiot|043 Wake Me Up When September Ends
Coldplay|001 Yellow|022 The Scientist|052 Fix You|081 Viva la Vida|022 Clocks|111 Paradise|161 Hymn for the Weekend|211 My Universe|141 A Sky Full of Stars
Linkin Park|001 In the End|031 Numb|072 What I've Done
Nickelback|012 How You Remind Me|051 Photograph|072 Rockstar
Evanescence|031 Bring Me to Life
The White Stripes|031 Seven Nation Army
The Killers|031 Mr. Brightside|042 Somebody Told Me|082 Human
Snow Patrol|061 Chasing Cars
Kings of Leon|081 Sex on Fire|081 Use Somebody
Maroon 5|042 This Love|111 Moves Like Jagger|121 Payphone|141 Sugar|171 Girls Like You
Imagine Dragons|121 Radioactive|171 Believer|171 Thunder|132 Demons
OneRepublic|061 Apologize|131 Counting Stars|222 I Ain't Worried
Train|012 Drops of Jupiter|091 Hey, Soul Sister
Måneskin|211 Zitti e buoni|212 I Wanna Be Your Slave
#Metal & Punk
Black Sabbath|701 Paranoid|713 Iron Man
Motörhead|801 Ace of Spades
Iron Maiden|821 Run to the Hills|822 The Number of the Beast|843 2 Minutes to Midnight|803 Running Free
Judas Priest|802 Breaking the Law
Twisted Sister|841 We're Not Gonna Take It
Metallica|911 Enter Sandman|911 Nothing Else Matters|912 The Unforgiven|862 Master of Puppets|882 One
Manowar|843 Warriors of the World
Helloween|873 I Want Out
Rage Against the Machine|921 Killing in the Name
System of a Down|012 Chop Suey!|012 Toxicity
Limp Bizkit|002 Rollin'|012 Behind Blue Eyes
Korn|993 Freak on a Leash
Slipknot|023 Duality
Disturbed|152 The Sound of Silence|003 Down with the Sickness
Marilyn Manson|962 The Beautiful People|012 Tainted Love
Papa Roach|001 Last Resort
Slayer|863 Raining Blood
Megadeth|903 Holy Wars
Pantera|923 Walk
Ramones|762 Blitzkrieg Bop|803 Rock 'n' Roll High School
Sex Pistols|772 Anarchy in the U.K.|772 God Save the Queen
The Clash|812 Should I Stay or Should I Go|791 London Calling
The Offspring|981 Pretty Fly (for a White Guy)|943 Self Esteem|993 Why Don't You Get a Job?
Blink-182|993 All the Small Things|993 What's My Age Again?
Sum 41|013 Fat Lip|012 In Too Deep
My Chemical Romance|062 Welcome to the Black Parade
Fall Out Boy|053 Sugar, We're Goin Down|153 Centuries
Paramore|073 Misery Business
#Indie
The Cure|852 Close to Me|922 Friday I'm in Love|873 Just Like Heaven
The Smiths|843 This Charming Man|863 There Is a Light That Never Goes Out
Depeche Mode|811 Just Can't Get Enough|841 People Are People|901 Enjoy the Silence|892 Personal Jesus
Blur|971 Song 2|943 Girls & Boys
The Verve|972 Bitter Sweet Symphony
Placebo|983 Every You Every Me
The Strokes|012 Last Nite|032 Reptilia
Franz Ferdinand|042 Take Me Out
Arctic Monkeys|052 I Bet You Look Good on the Dancefloor|132 Do I Wanna Know?|133 R U Mine?
Kaiser Chiefs|042 Ruby|043 I Predict a Riot
Bloc Party|053 Banquet
The Kooks|063 Naive
MGMT|072 Kids|073 Electric Feel
Florence + the Machine|082 Dog Days Are Over|092 You've Got the Love
Mumford & Sons|092 Little Lion Man|122 I Will Wait
Foster the People|101 Pumped Up Kicks
The Lumineers|121 Ho Hey
Of Monsters and Men|112 Little Talks
Hozier|131 Take Me to Church|232 Too Sweet
Lana Del Rey|111 Video Games|122 Summertime Sadness|113 Born to Die
Glass Animals|202 Heat Waves
alt-J|123 Breezeblocks
Two Door Cinema Club|103 What You Know
Milky Chance|131 Stolen Dance
Bastille|132 Pompeii
#Dance
Snap!|901 The Power|921 Rhythm Is a Dancer
2 Unlimited|931 No Limit|912 Get Ready for This
Haddaway|931 What Is Love|932 Life
Culture Beat|931 Mr. Vain
Dr. Alban|921 It's My Life
Ace of Base|921 All That She Wants|931 The Sign|952 Beautiful Life
Captain Hollywood Project|923 More and More
Corona|932 The Rhythm of the Night
La Bouche|942 Be My Lover|943 Sweet Dreams
Real McCoy|932 Another Night
Masterboy|943 Feel the Heat of the Night
Scooter|942 Hyper Hyper|951 How Much Is the Fish?|952 Endless Summer|012 Ramp! (The Logical Song)|012 Nessaja|031 Maria (I Like It Loud)
Fun Factory|943 Close to You
Rednex|941 Cotton Eye Joe|952 Wish You Were Here
Robin S.|933 Show Me Love
Reel 2 Real|931 I Like to Move It
Los del Río|931 Macarena
Faithless|953 Insomnia
Robert Miles|952 Children
Sash!|972 Ecuador|963 Encore une fois
Aqua|971 Barbie Girl|972 Doctor Jones|973 My Oh My
Vengaboys|991 Boom, Boom, Boom, Boom!!|992 We're Going to Ibiza|982 We Like to Party!
Lou Bega|991 Mambo No. 5
Eiffel 65|991 Blue (Da Ba Dee)|992 Move Your Body
Gigi D'Agostino|991 L'amour toujours|993 Bla Bla Bla
ATB|982 9 PM (Till I Come)
Alice Deejay|993 Better Off Alone
Darude|992 Sandstorm
Modjo|001 Lady (Hear Me Tonight)
Daft Punk|971 Around the World|001 One More Time|131 Get Lucky|973 Da Funk
Stardust|982 Music Sounds Better with You
Groove Armada|013 Superstylin'
Spiller|002 Groovejet
DJ Ötzi|001 Anton aus Tirol
ATC|001 Around the World (La La La La La)
Las Ketchup|021 The Ketchup Song
Panjabi MC|032 Mundian To Bach Ke
O-Zone|041 Dragostea din tei
Eric Prydz|042 Call on Me
Benny Benassi|033 Satisfaction
Global Deejays|043 The Sound of San Francisco
Cascada|052 Everytime We Touch|091 Evacuate the Dancefloor
Fedde Le Grand|063 Put Your Hands Up for Detroit
David Guetta|091 When Love Takes Over|091 Sexy Bitch|111 Titanium|102 Memories|181 2U|221 I'm Good (Blue)
Black Eyed Peas|091 I Gotta Feeling|091 Boom Boom Pow
Yolanda Be Cool|102 We No Speak Americano
Stromae|091 Alors on danse|132 Papaoutai
Swedish House Mafia|121 Don't You Worry Child
Avicii|111 Levels|131 Wake Me Up|132 Hey Brother|141 The Nights|151 Waiting for Love
Calvin Harris|112 Feel So Close|141 Summer|171 Feels|141 Blame|181 One Kiss
Martin Garrix|132 Animals
Robin Schulz|141 Prayer in C|151 Sugar|142 Waves
OMI|141 Cheerleader
Felix Jaehn|151 Ain't Nobody (Loves Me Better)
Lost Frequencies|142 Are You with Me
Major Lazer|151 Lean On
Kygo|142 Firestone|162 Stay
Alan Walker|151 Faded
The Chainsmokers|161 Closer|171 Something Just Like This
Alle Farben|162 Please Tell Rosie|163 Bad Ideas
Clean Bandit|141 Rather Be|161 Rockabye
Ofenbach|162 Be Mine
Purple Disco Machine|201 Hypnotized
Topic|201 Breaking Me
Meduza|191 Piece of Your Heart
Elton John & Britney Spears|221 Hold Me Closer
#Techno & Electronic
Kraftwerk|742 Autobahn|782 Das Model|833 Tour de France
Jean-Michel Jarre|772 Oxygène, Pt. 4
MARRS|873 Pump Up the Volume
Technotronic|891 Pump Up the Jam
The Prodigy|961 Firestarter|962 Breathe|973 Smack My Bitch Up|913 Charly
Underworld|953 Born Slippy .NUXX
Marusha|942 Somewhere over the Rainbow
U96|911 Das Boot
Westbam|973 Sonic Empire
Members of Mayday|023 10 in 01
Fatboy Slim|983 Praise You|982 Right Here, Right Now
The Chemical Brothers|992 Hey Boy Hey Girl
Moby|992 Porcelain|992 Why Does My Heart Feel So Bad?
Paul van Dyk|983 For an Angel
Tiësto|043 Adagio for Strings
Paul Kalkbrenner|082 Sky and Sand
Deadmau5|083 Strobe
Skrillex|103 Scary Monsters and Nice Sprites
Fisher|183 Losing It
Fred again..|223 Delilah (Pull Me Out of This)
#Hip-Hop
The Sugarhill Gang|791 Rapper's Delight
Grandmaster Flash & the Furious Five|822 The Message
Run-DMC|861 Walk This Way|833 It's Like That
Beastie Boys|862 (You Gotta) Fight for Your Right|983 Intergalactic
Salt-N-Pepa|871 Push It|932 Whatta Man
MC Hammer|901 U Can't Touch This
Vanilla Ice|901 Ice Ice Baby
House of Pain|921 Jump Around
Cypress Hill|932 Insane in the Brain
Snoop Dogg|932 What's My Name?|041 Drop It Like It's Hot|063 Sensual Seduction
Coolio|951 Gangsta's Paradise
2Pac|952 California Love|982 Changes
The Notorious B.I.G.|973 Mo Money Mo Problems
Puff Daddy|971 I'll Be Missing You
Fugees|961 Killing Me Softly|962 Ready or Not
Will Smith|971 Men in Black|982 Gettin' Jiggy wit It|993 Wild Wild West
Warren G|942 Regulate
Lauryn Hill|982 Doo Wop (That Thing)
Dr. Dre|992 Still D.R.E.|993 The Next Episode
Eminem|001 Stan|002 The Real Slim Shady|021 Without Me|021 Lose Yourself|101 Love the Way You Lie|132 The Monster|992 My Name Is
50 Cent|031 In da Club|052 Candy Shop
OutKast|031 Hey Ya!|012 Ms. Jackson
Missy Elliott|022 Work It
Nelly|021 Hot in Herre|021 Dilemma
Jay-Z|091 Empire State of Mind|042 99 Problems
Black Eyed Peas|031 Where Is the Love?|052 My Humps
Kanye West|071 Stronger|053 Gold Digger
Flo Rida|072 Low|093 Right Round
Macklemore & Ryan Lewis|121 Thrift Shop|122 Can't Hold Us
Nicki Minaj|103 Super Bass
Wiz Khalifa|151 See You Again
Drake|181 God's Plan|182 In My Feelings|152 Hotline Bling
Post Malone|182 Rockstar|192 Circles
Travis Scott|182 Sicko Mode
Lil Nas X|191 Old Town Road
Cardi B|172 Bodak Yellow
Kendrick Lamar|172 Humble|243 Not Like Us
Roddy Ricch|193 The Box
#Deutschrap
Die Fantastischen Vier|921 Die da!?!|951 Sie ist weg|991 MfG|041 Troy|042 Sommerregen|952 Populär
Fettes Brot|951 Nordisch by Nature|962 Jein|012 Schwule Mädchen|051 Emanuela
Fünf Sterne deluxe|003 Die Leude
Freundeskreis|972 A-N-N-A
Absolute Beginner|982 Liebes Lied|033 Gustav Gans|982 Hammerhart
Sabrina Setlur|972 Du liebst mich nicht
Tic Tac Toe|962 Verpiss dich|971 Warum?
Dynamite Deluxe|003 Wie jetzt?
Samy Deluxe|013 Weck mich auf
Sido|042 Mein Block|091 Hey du!|151 Astronaut|143 Bilder im Kopf
Bushido|063 Von der Skyline zum Bordstein zurück|072 Alles wird gut
Peter Fox|081 Haus am See|082 Alles neu|083 Schwarz zu blau|221 Zukunft Pink
Seeed|052 Aufstehn|122 Augenbling|001 Dickes B
Jan Delay|061 Klar|092 Oh Jonny|062 Für immer und dich
Deichkind|083 Remmidemmi|153 So 'ne Musik|123 Leider geil
Marteria|142 Lila Wolken|143 OMG!
Cro|111 Easy|121 Du|141 Traum
Casper|113 So perfekt
Marteria & Casper|182 Champion Sound
Kraftklub|113 Songs für Liam
Capital Bra|182 Melodien|182 One Night Stand|181 Cherry Lady
Apache 207|191 Roller|231 Komet|203 Bläulich
Shirin David|192 Gib ihm|201 Ich darf das|241 Bauch Beine Po
Samra|193 Tilidin
Bonez MC|163 Palmen aus Plastik
RAF Camora|173 Primo
Juju|191 Vermissen
Ski Aggu|232 Friesenjung
Nina Chuba|221 Wildberry Lillet
01099|223 Glücklich
#Soul & R&B
Aretha Franklin|671 Respect|682 Think|683 I Say a Little Prayer
Otis Redding|682 (Sittin' On) The Dock of the Bay
Sam & Dave|673 Soul Man
Marvin Gaye|682 I Heard It Through the Grapevine|821 Sexual Healing|713 What's Going On|732 Let's Get It On
The Supremes|642 Baby Love|663 You Can't Hurry Love
The Temptations|641 My Girl|723 Papa Was a Rollin' Stone
Stevie Wonder|731 Superstition|841 I Just Called to Say I Love You|702 Signed, Sealed, Delivered|762 Isn't She Lovely|802 Master Blaster
Four Tops|662 Reach Out I'll Be There
Percy Sledge|662 When a Man Loves a Woman
Ben E. King|611 Stand by Me
The Jackson 5|691 I Want You Back|702 ABC
Bill Withers|712 Ain't No Sunshine|772 Lovely Day|721 Lean on Me
Al Green|713 Let's Stay Together
Tina Turner|841 What's Love Got to Do with It|891 The Best|842 Private Dancer|852 We Don't Need Another Hero|952 GoldenEye
Sade|843 Smooth Operator
Terence Trent D'Arby|873 Wishing Well
Boyz II Men|922 End of the Road
TLC|991 No Scrubs|952 Waterfalls
R. Kelly|962 I Believe I Can Fly
Toni Braxton|961 Un-Break My Heart
En Vogue|923 Free Your Mind
Destiny's Child|012 Survivor|001 Independent Women|991 Say My Name|012 Bootylicious
Alicia Keys|012 Fallin'|072 No One|032 If I Ain't Got You
Beyoncé|031 Crazy in Love|081 Halo|081 Single Ladies|061 Irreplaceable|222 Break My Soul
Usher|041 Yeah!|042 Burn|103 OMG
Craig David|002 7 Days
Ne-Yo|062 So Sick
Chris Brown|083 With You
Joss Stone|043 Super Duper Love
John Legend|131 All of Me
Aloe Blacc|101 I Need a Dollar
Khalid|173 Young Dumb & Broke
SZA|231 Kill Bill
Teddy Swims|231 Lose Control
#Disco & Funk
Gloria Gaynor|781 I Will Survive
Donna Summer|751 Love to Love You Baby|771 I Feel Love|792 Hot Stuff|793 Bad Girls
Village People|781 Y.M.C.A.|791 In the Navy|782 Macho Man
Earth, Wind & Fire|781 September|791 Boogie Wonderland|813 Let's Groove
Chic|781 Le Freak|792 Good Times
Sister Sledge|791 We Are Family|792 He's the Greatest Dancer
Kool & the Gang|801 Celebration|843 Fresh|812 Get Down on It
KC and the Sunshine Band|751 That's the Way (I Like It)|762 (Shake, Shake, Shake) Shake Your Booty
Anita Ward|791 Ring My Bell
Patrick Hernandez|782 Born to Be Alive
Ottawan|802 D.I.S.C.O.|813 Hands Up
The Trammps|763 Disco Inferno
Amii Stewart|793 Knock on Wood
Lipps Inc.|791 Funkytown
George McCrae|742 Rock Your Baby
Barry White|742 You're the First, the Last, My Everything
Hot Chocolate|752 You Sexy Thing
The Weather Girls|821 It's Raining Men
Irene Cara|831 Flashdance... What a Feeling|802 Fame
The Pointer Sisters|822 I'm So Excited|843 Jump (for My Love)
Jamiroquai|961 Virtual Insanity|992 Canned Heat|962 Cosmic Girl
James Brown|653 I Got You (I Feel Good)
Rick James|813 Super Freak
Chaka Khan|842 I Feel for You|783 I'm Every Woman
Jessie Ware|203 Spotlight
#Deutsche Schlager
Freddy Quinn|622 Junge, komm bald wieder
Drafi Deutscher|651 Marmor, Stein und Eisen bricht
Roy Black|691 Ganz in Weiß|712 Schön ist es auf der Welt zu sein
Peter Alexander|761 Die kleine Kneipe
Udo Jürgens|661 Merci, Chérie|741 Griechischer Wein|771 Aber bitte mit Sahne|771 Mit 66 Jahren|751 Ein ehrenwertes Haus|822 Ich war noch niemals in New York|702 Anuschka
Siw Malmkvist|642 Liebeskummer lohnt sich nicht
Manuela|632 Schuld war nur der Bossa Nova
Connie Francis|602 Die Liebe ist ein seltsames Spiel
Peggy March|652 Mit 17 hat man noch Träume
Ricky Shayne|692 Ich sprenge alle Ketten
Daliah Lavi|713 Oh, wann kommst du?
Katja Ebstein|702 Wunder gibt es immer wieder|803 Theater
Rex Gildo|721 Fiesta Mexicana
Tony Marshall|712 Schöne Maid
Heino|713 Blau blüht der Enzian|892 Enzian
Chris Roberts|713 Ich bin verliebt in die Liebe
Michael Holm|701 Mendocino|742 Tränen lügen nicht
Mary Roos|723 Arizona Man
Vicky Leandros|741 Theo, wir fahr'n nach Lodz|712 Ich hab' die Liebe geseh'n
Juliane Werding|722 Am Tag, als Conny Kramer starb|863 Stimmen im Wind
Bata Illic|723 Michaela
Christian Anders|723 Es fährt ein Zug nach Nirgendwo
Cindy & Bert|733 Immer wieder sonntags
Jürgen Marcus|721 Eine neue Liebe ist wie ein neues Leben
Howard Carpendale|742 Das schöne Mädchen von Seite 1|751 Ti amo|842 Hello Again|781 Nachts, wenn alles schläft
Bernd Clüver|731 Der Junge mit der Mundharmonika
Nicki|833 Samstag Nacht
Marianne Rosenberg|751 Er gehört zu mir|762 Marleen
Wolfgang Petry|962 Verlieben, verloren, vergessen, verzeih'n|971 Wahnsinn|962 Bronze, Silber und Gold|983 Weiß der Geier|832 Der Himmel brennt
Andrea Jürgens|773 Und dabei liebe ich euch beide
Roland Kaiser|801 Santa Maria|802 Dich zu lieben|771 Sieben Fässer Wein|141 Warum hast du nicht nein gesagt|822 Manchmal möchte ich schon mit dir|812 Lieb mich ein letztes Mal|803 Joana
Peter Maffay|701 Du|763 Und es war Sommer
Costa Cordalis|761 Anita
Jürgen Drews|761 Ein Bett im Kornfeld|992 König von Mallorca
Wencke Myhre|663 Beiß nicht gleich in jeden Apfel
Gitte Hænning|631 Ich will 'nen Cowboy als Mann|822 Ich will alles
Ireen Sheer|783 Feuer
Nicole|821 Ein bißchen Frieden
Dschinghis Khan|791 Dschinghis Khan|791 Moskau
G.G. Anderson|813 Mama Lorraine
Andy Borg|822 Adios Amor
Die Flippers|862 Die rote Sonne von Barbados|912 Lotosblume
Nino de Angelo|831 Jenseits von Eden
Mireille Mathieu|692 Hinter den Kulissen von Paris|703 An einem Sonntag in Avignon
Demis Roussos|773 Kyrila
Frank Zander|753 Ich trink auf dein Wohl, Marie
Matthias Reim|901 Verdammt, ich lieb' dich|903 Ich hab geträumt von dir
Kristina Bach|933 Erst ein Cappuccino
Andrea Berg|971 Du hast mich tausendmal belogen|013 Die Gefühle haben Schweigepflicht
Michelle|973 Wie Flammen im Wind|013 Wer Liebe lebt
Brunner & Brunner|943 Wegen dir
Claudia Jung|933 Je t'aime mon amour
Guildo Horn|982 Guildo hat euch lieb!
Dieter Thomas Kuhn|973 Es war Sommer
Hansi Hinterseer|943 Du hast mich heut noch nicht geküsst
Semino Rossi|043 Rot sind die Rosen
Helene Fischer|131 Atemlos durch die Nacht|092 Ich will immer wieder... dieses Fieber spür'n|111 Phänomen|131 Fehlerfrei|171 Herzbeben|213 Vamos a Marte
Andreas Gabalier|111 I sing a Liad für di|132 Amoi seg' ma uns wieder
DJ Ötzi|071 Ein Stern (... der deinen Namen trägt)
Beatrice Egli|132 Mein Herz
Vanessa Mai|163 Wolke 7
Ben Zucker|182 Was für eine geile Zeit
Maite Kelly|162 Sieben Leben für dich|182 Warum hast du nicht nein gesagt
Mickie Krause|072 Schatzi schenk mir ein Foto|001 Zehn nackte Friseusen
Peter Wackel|083 Joana
Isi Glück|223 Delfin
DJ Robin & Schürze|221 Layla
Michael Wendler|083 Sie liebt den DJ
Anna-Maria Zimmermann|103 1000 Träume weit
Kerstin Ott|161 Die immer lacht
Ramon Roselly|203 Eine Nacht
Fantasy|163 Darling
#NDW
Nena|821 Nur geträumt|831 99 Luftballons|842 Irgendwie, irgendwo, irgendwann|832 Leuchtturm|843 ? (Fragezeichen)
Trio|821 Da Da Da
Markus|821 Ich will Spaß
Extrabreit|822 Hurra, hurra, die Schule brennt|822 Flieger, grüß mir die Sonne
Ideal|802 Blaue Augen|803 Berlin
Peter Schilling|821 Major Tom (Völlig losgelöst)|833 Die Wüste lebt
Geier Sturzflug|831 Bruttosozialprodukt|833 Besuchen Sie Europa
UKW|821 Sommersprossen
Spider Murphy Gang|811 Skandal im Sperrbezirk|822 Wo bist du?
Hubert Kah|822 Sternenhimmel|823 Rosemarie
Frl. Menke|823 Hohe Berge|823 Tretboot in Seenot
Joachim Witt|811 Goldener Reiter
Falco|821 Der Kommissar|851 Rock Me Amadeus|851 Jeanny|862 Coming Home|963 Mutter, der Mann mit dem Koks ist da
Steinwolke|833 Katharine, Katharine
Relax|823 Weil i di mog
Andreas Dorau|813 Fred vom Jupiter
Rheingold|823 3klangsdimensionen
Ixi|833 Der Knutschfleck
EAV|851 Ba-Ba-Banküberfall|881 Küss die Hand, schöne Frau|872 An der Copacabana|903 Samurai
Klaus Lage|842 1000 und 1 Nacht (Zoom!)
Münchener Freiheit|872 Tausendmal Du|862 Ohne dich
#Deutschpop
Herbert Grönemeyer|841 Männer|842 Bochum|842 Flugzeuge im Bauch|881 Was soll das|021 Mensch|071 Stück vom Himmel|923 Luxus|982 Bleibt alles anders|023 Der Weg
Marius Müller-Westernhagen|782 Mit 18|872 Sexy|891 Freiheit|943 Es geht mir gut
Udo Lindenberg|831 Sonderzug nach Pankow|732 Andrea Doria|082 Wozu sind Kriege da|111 Cello
BAP|812 Verdamp lang her|822 Kristallnaach
Peter Maffay|792 So bist du|833 Über sieben Brücken musst du gehn
Karat|782 Über sieben Brücken musst du gehn
Puhdys|733 Wenn ein Mensch lebt|792 Alt wie ein Baum
City|772 Am Fenster
Silly|863 Bataillon d'amour
Ich + Ich|072 Vom selben Stern|072 Stark|092 Pflaster|052 Du erinnerst mich an Liebe
Rosenstolz|062 Ich bin ich|061 Liebe ist alles
Xavier Naidoo|052 Dieser Weg|982 Führ mich ans Licht|093 Alles kann besser werden
Die Prinzen|911 Millionär|912 Gabi und Klaus|932 Alles nur geklaut|953 Du musst ein Schwein sein
Pur|911 Lena|952 Abenteuerland|913 Funkelperlenaugen
Fools Garden|952 Lemon Tree
Echt|993 Du trägst keine Liebe in dir
Laith Al-Deen|003 Bilder von dir
Glashaus|012 Wenn das Liebe ist
2raumwohnung|043 36 Grad
Juli|042 Perfekte Welle|042 Geile Zeit
Silbermond|042 Symphonie|061 Das Beste|092 Irgendwas bleibt|043 Durch die Nacht
Wir sind Helden|032 Guten Tag|052 Nur ein Wort|052 Von hier an blind|032 Denkmal
Revolverheld|052 Freunde bleiben|131 Ich lass für dich das Licht an|143 Lass uns gehen
Christina Stürmer|052 Nie genug|043 Vorbei
Clueso|082 Keinen Zentimeter|143 Stadtrand
Adel Tawil|132 Lieder
Andreas Bourani|141 Auf uns|112 Nur in meinem Kopf|143 Auf anderen Wegen
Tim Bendzko|111 Nur noch kurz die Welt retten|162 Keine Maschine
Philipp Poisel|103 Wie soll ein Mensch das ertragen
Unheilig|101 Geboren um zu leben
Mark Forster|141 Au revoir|151 Flash mich|161 Chöre|171 Kogong|181 Sowieso|182 Einmal
Max Giesinger|161 80 Millionen|161 Wenn sie tanzt|182 Legenden
Sarah Connor|151 Wie schön du bist|152 Das Leben ist schön|192 Vincent
Sportfreunde Stiller|061 '54, '74, '90, 2006|062 Ein Kompliment|132 Applaus, Applaus
AnnenMayKantereit|163 Pocahontas|143 Barfuß am Klavier
Namika|151 Lieblingsmensch|182 Je ne parle pas français
Joris|152 Herz über Kopf
Wincent Weiss|161 Musik sein|171 Feuerwerk
Lea|182 Leiser
Johannes Oerding|172 Kreise|193 An guten Tagen
Kerstin Ott|182 Regenbogenfarben
Lotte|182 Auf das, was da noch kommt
Zoe Wees|202 Control
Leony|212 Faded Love
Ayliva|231 Wie
#Deutschrock
Die Toten Hosen|881 Hier kommt Alex|961 Zehn kleine Jägermeister|121 Tage wie diese|932 Alles aus Liebe|962 Bonnie & Clyde|962 Paradies|042 Freunde|083 Strom|123 Altes Fieber
Die Ärzte|931 Schrei nach Liebe|981 Männer sind Schweine|842 Zu spät|872 Westerland|932 Friedenspanzer|002 Manchmal haben Frauen|032 Unrockbar|072 Junge|033 Deine Schuld
Scorpions|773 He's a Woman, She's a Man
Rammstein|971 Du hast|971 Engel|011 Sonne|012 Ich will|042 Amerika|043 Mein Teil|192 Deutschland|013 Mutter
Oomph!|043 Augen auf!
In Extremo|033 Küss mich
Subway to Sally|073 Auf Kiel
Selig|943 Ohne dich
Element of Crime|013 Delmenhorst
Tocotronic|953 Ich möchte Teil einer Jugendbewegung sein
Die Sterne|963 Was hat dich bloß so ruiniert
Beatsteaks|043 Hand in Hand|073 Jane Became Insane
Sportfreunde Stiller|043 Ich, Roque
H-Blockx|943 Risin' High
Guano Apes|973 Open Your Eyes|002 Lords of the Boards
Reamonn|002 Supergirl
Tokio Hotel|051 Durch den Monsun|052 Schrei
Killerpilze|063 Richtig Scheiße
Böhse Onkelz|043 Mexico
Kraftklub|123 Kein Liebeslied
Feine Sahne Fischfilet|153 Zurück in unserer Stadt
Madsen|053 Die Perfektion
Jupiter Jones|111 Still
Frei.Wild|143 Sieger stehen da auf, wo Verlierer liegen bleiben
#Reggae
Bob Marley & The Wailers|741 No Woman, No Cry|802 Could You Be Loved|771 Three Little Birds|772 Jamming|801 Redemption Song|772 Is This Love|731 I Shot the Sheriff|773 Exodus|842 Buffalo Soldier|731 Get Up, Stand Up
Desmond Dekker|682 Israelites
Jimmy Cliff|723 The Harder They Come|932 I Can See Clearly Now
Johnny Nash|722 I Can See Clearly Now
Peter Tosh|763 Legalize It
Eddy Grant|822 I Don't Wanna Dance|832 Electric Avenue|882 Gimme Hope Jo'anna
UB40|831 Red Red Wine|931 (I Can't Help) Falling in Love with You|852 I Got You Babe|903 Kingston Town
Musical Youth|822 Pass the Dutchie
Inner Circle|931 Sweat (A La La La La Long)|933 Bad Boys
Aswad|883 Don't Turn Around
Maxi Priest|903 Close to You
Chaka Demus & Pliers|933 Tease Me
Shaggy|931 Oh Carolina|001 It Wasn't Me|001 Angel|951 Boombastic
Big Mountain|942 Baby, I Love Your Way
Sean Paul|032 Get Busy|052 Temperature
Gentleman|043 Superior|103 To the Top
Culcha Candela|072 Hamma!|093 Monsta
Magic!|141 Rude
Matisyahu|083 One Day
#Country
Johnny Cash|631 Ring of Fire|562 I Walk the Line|693 A Boy Named Sue|033 Hurt
Dolly Parton|732 Jolene|801 9 to 5
Kenny Rogers|782 The Gambler|833 Islands in the Stream
John Denver|711 Take Me Home, Country Roads|753 Thank God I'm a Country Boy
Glen Campbell|752 Rhinestone Cowboy
Tammy Wynette|683 Stand by Your Man
Willie Nelson|803 On the Road Again
Lynn Anderson|702 Rose Garden
The Bellamy Brothers|761 Let Your Love Flow
Billy Ray Cyrus|921 Achy Breaky Heart
Shania Twain|991 Man! I Feel Like a Woman!|981 That Don't Impress Me Much|982 You're Still the One
Faith Hill|993 Breathe
LeAnn Rimes|002 Can't Fight the Moonlight
The Chicks|993 Goodbye Earl
Rascal Flatts|063 Life Is a Highway
Carrie Underwood|063 Before He Cheats
Lady A|093 Need You Now
Luke Combs|232 Fast Car
Morgan Wallen|233 Last Night
Zach Bryan|223 Something in the Orange
Darius Rucker|133 Wagon Wheel
Shaboozey|241 A Bar Song (Tipsy)
Truck Stop|803 Take It Easy, altes Haus
The BossHoss|053 Hey Ya
Gunter Gabriel|743 Hey Boss, ich brauch' mehr Geld
#Latin
Santana|991 Smooth|992 Maria Maria|702 Oye como va
Ritchie Valens|582 La Bamba
Los Lobos|871 La Bamba
Gipsy Kings|872 Bamboléo|883 Volare
Lou Bega|992 I Got a Girl
Ricky Martin|991 Livin' la vida loca|981 The Cup of Life|952 Maria
Enrique Iglesias|991 Bailamos|011 Hero|141 Bailando
Gloria Estefan|853 Conga
Jennifer Lopez|991 If You Had My Love|111 On the Floor|002 Let's Get Loud
Daddy Yankee|042 Gasolina
Don Omar|103 Danza Kuduro
Juanes|043 La camisa negra
Michel Teló|111 Ai se eu te pego
Luis Fonsi|171 Despacito
J Balvin|171 Mi gente
Enrique Iglesias & Nicky Jam|172 El perdón
Camila Cabello|171 Havana|192 Señorita
Álvaro Soler|151 El mismo sol|161 Sofia|182 La cintura
Rosalía|193 Con altura
Bad Bunny|202 Dakiti|221 Tití me preguntó
Karol G|222 Provenza
Kaoma|891 Lambada
`;
