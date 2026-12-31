// Songliste: Interpret|JJS Titel  (JJ = Jahr, S = 1 leicht, 2 mittel, 3 schwer)
const SONGS=`
#Pop
ABBA|741 Waterloo|751 Mamma Mia|751 SOS|761 Dancing Queen|761 Money, Money, Money|762 Fernando|771 Knowing Me, Knowing You|772 The Name of the Game|781 Take a Chance on Me|791 Gimme! Gimme! Gimme!|792 Chiquitita|801 Super Trouper|801 The Winner Takes It All|812 One of Us|822 The Day Before You Came|733 Ring Ring|753 I Do, I Do, I Do, I Do, I Do|792 Voulez-Vous|753 Bang-A-Boomerang|793 Angeleyes|793 I Have a Dream|782 Summer Night City|803 On and On and On|813 Head over Heels|823 Under Attack|743 Honey, Honey|773 Eagle|793 Does Your Mother Know
The Beatles|631 She Loves You|631 I Want to Hold Your Hand|641 A Hard Day's Night|642 Can't Buy Me Love|651 Help!|651 Yesterday|661 Yellow Submarine|662 Paperback Writer|671 All You Need Is Love|681 Hey Jude|691 Come Together|692 Get Back|701 Let It Be|672 Penny Lane|673 Strawberry Fields Forever|652 Ticket to Ride|653 Day Tripper|662 Eleanor Rigby|652 We Can Work It Out|691 Ob-La-Di, Ob-La-Da|643 I Feel Fine|683 Lady Madonna|693 The Ballad of John and Yoko|701 The Long and Winding Road|692 Something
The Beach Boys|662 Good Vibrations|642 I Get Around|633 Surfin' U.S.A.|663 God Only Knows|881 Kokomo|643 Fun, Fun, Fun|652 Help Me, Rhonda|653 California Girls|662 Sloop John B|663 Wouldn't It Be Nice
The Monkees|661 I'm a Believer|672 Daydream Believer|673 A Little Bit Me, a Little Bit You|663 Last Train to Clarksville
Simon & Garfunkel|652 The Sound of Silence|682 Mrs. Robinson|701 Bridge Over Troubled Water|692 The Boxer
The Mamas & the Papas|651 California Dreamin'|663 Monday, Monday|683 Dream a Little Dream of Me
The Turtles|671 Happy Together
The Archies|691 Sugar, Sugar
Tom Jones|651 It's Not Unusual|682 Delilah|881 Kiss|991 Sex Bomb
Roy Orbison|641 Oh, Pretty Woman|893 California Blue
Nancy Sinatra|661 These Boots Are Made for Walkin'
Scott McKenzie|671 San Francisco
Dusty Springfield|683 Son of a Preacher Man
Neil Diamond|691 Sweet Caroline|723 Song Sung Blue
Elton John|702 Your Song|721 Rocket Man|732 Crocodile Rock|742 Don't Let the Sun Go Down on Me|831 I'm Still Standing|832 I Guess That's Why They Call It the Blues|852 Nikita|941 Can You Feel the Love Tonight|971 Candle in the Wind 1997|211 Cold Heart|733 Daniel|733 Goodbye Yellow Brick Road|743 Philadelphia Freedom|762 Don't Go Breaking My Heart|783 Song for Guy|893 Sacrifice|943 Believe|013 I Want Love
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
Nelly Furtado|001 I'm Like a Bird|061 Maneater|061 All Good Things|061 Say It Right|062 Promiscuous|013 Turn Off the Light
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
The Hollies|663 Bus Stop|693 He Ain't Heavy, He's My Brother|723 Long Cool Woman in a Black Dress|742 The Air That I Breathe
Herman's Hermits|643 I'm into Something Good|673 No Milk Today
The Searchers|643 Needles and Pins
Manfred Mann|642 Do Wah Diddy Diddy|682 Mighty Quinn
The Tremeloes|673 Silence Is Golden
The Equals|682 Baby, Come Back
The Foundations|683 Build Me Up Buttercup
The Box Tops|673 The Letter
The Lovin' Spoonful|663 Summer in the City
The Walker Brothers|663 The Sun Ain't Gonna Shine Anymore
Petula Clark|642 Downtown|673 This Is My Song
Lulu|643 Shout|673 To Sir with Love
Sandie Shaw|672 Puppet on a String
Cilla Black|643 Anyone Who Had a Heart
Barry Ryan|682 Eloise
Christie|702 Yellow River|703 San Bernadino
Mungo Jerry|701 In the Summertime|713 Lady Rose
The Sweet|713 Co-Co|733 Hell Raiser|742 Teenage Rampage
T. Rex|713 Hot Love|711 Get It On|723 Metal Guru|723 Telegram Sam
Suzi Quatro|732 Can the Can|733 48 Crash|742 Devil Gate Drive|782 If You Can't Give Me Love|782 Stumblin' In
Bay City Rollers|752 Bye Bye Baby|763 Saturday Night
Gilbert O'Sullivan|722 Alone Again (Naturally)|722 Clair|733 Get Down
Albert Hammond|723 It Never Rains in Southern California|733 I'm a Train
David Cassidy|723 How Can I Be Sure
The Osmonds|713 One Bad Apple|723 Crazy Horses
Olivia Newton-John|741 I Honestly Love You|781 Hopelessly Devoted to You|803 Magic|801 Xanadu|811 Physical|752 Have You Never Been Mellow
John Travolta & Olivia Newton-John|781 You're the One That I Want|781 Summer Nights
10cc|752 I'm Not in Love|782 Dreadlock Holiday|773 The Things We Do for Love
Baccara|772 Yes Sir, I Can Boogie|783 Sorry, I'm a Lady
Luv'|783 You're the Greatest Lover|793 Trojan Horse
Pussycat|762 Mississippi
Bonnie Tyler|832 Total Eclipse of the Heart|771 It's a Heartache|842 Holding Out for a Hero
Kate Bush|782 Wuthering Heights|851 Running Up That Hill|803 Babooshka
Rod Stewart|712 Maggie May|751 Sailing|771 I Don't Want to Talk About It|782 Da Ya Think I'm Sexy?|813 Young Turks|832 Baby Jane|913 Rhythm of My Heart|933 Have I Told You Lately
Leo Sayer|762 You Make Me Feel Like Dancing|773 When I Need You
Gerry Rafferty|782 Baker Street
Christopher Cross|802 Ride Like the Wind|803 Sailing|812 Arthur's Theme
Hall & Oates|813 Private Eyes|822 Maneater|813 I Can't Go for That|842 Out of Touch
Kim Carnes|812 Bette Davis Eyes
Men at Work|812 Down Under|822 Who Can It Be Now?
Kajagoogoo|832 Too Shy
Limahl|842 The NeverEnding Story
Howard Jones|832 What Is Love?|853 Things Can Only Get Better
Nik Kershaw|842 I Won't Let the Sun Go Down on Me|842 Wouldn't It Be Good|843 The Riddle
Paul Young|833 Wherever I Lay My Hat|853 Every Time You Go Away
OMD|802 Enola Gay|813 Maid of Orleans|843 Locomotion|863 If You Leave
Yazoo|822 Only You|822 Don't Go
Eurythmics|831 Sweet Dreams (Are Made of This)|852 There Must Be an Angel|862 Thorn in My Side|842 Here Comes the Rain Again
Soft Cell|811 Tainted Love|823 Say Hello, Wave Goodbye
The Human League|812 Don't You Want Me|863 Human
Talk Talk|842 It's My Life|843 Such a Shame|863 Life's What You Make It
Ultravox|802 Vienna|843 Dancing with Tears in My Eyes
Bronski Beat|842 Smalltown Boy
The Communards|862 Don't Leave Me This Way
Erasure|863 Sometimes|882 A Little Respect|923 Take a Chance on Me
Frankie Goes to Hollywood|832 Relax|842 Two Tribes|842 The Power of Love
Dead or Alive|843 You Spin Me Round
F. R. David|822 Words
Ryan Paris|832 Dolce Vita
Gazebo|832 I Like Chopin
Matia Bazar|853 Ti sento
Laura Branigan|822 Gloria|842 Self Control
Kim Wilde|812 Kids in America|862 You Keep Me Hangin' On|812 Cambodia
Sam Brown|883 Stop!
Black|863 Wonderful Life
Johnny Logan|872 Hold Me Now
Desireless|872 Voyage, voyage
Sabrina|872 Boys (Summertime Love)
Milli Vanilli|882 Girl You Know It's True
Jason Donovan|893 Sealed with a Kiss
Kylie Minogue & Jason Donovan|883 Especially for You
Belinda Carlisle|871 Heaven Is a Place on Earth|873 Leave a Light On
Tiffany|873 I Think We're Alone Now
Debbie Gibson|883 Foolish Beat
Richard Marx|892 Right Here Waiting
Alannah Myles|902 Black Velvet
Sinéad O'Connor|901 Nothing Compares 2 U
Wilson Phillips|902 Hold On
Lisa Stansfield|892 All Around the World|913 Change
Seal|912 Crazy|943 Kiss from a Rose
Right Said Fred|911 I'm Too Sexy|923 Deeply Dippy
Shakespears Sister|922 Stay
Tasmin Archer|922 Sleeping Satellite
Annie Lennox|923 Why|953 No More I Love You's
Crowded House|923 Weather with You
Deacon Blue|893 Real Gone Kid
Meat Loaf|932 I'd Do Anything for Love|773 Paradise by the Dashboard Light
Sheryl Crow|942 All I Wanna Do
Des'ree|942 You Gotta Be|983 Life
Lisa Loeb|943 Stay (I Missed You)
Edwyn Collins|943 A Girl Like You
Joan Osborne|952 One of Us
Deep Blue Something|953 Breakfast at Tiffany's
The Cardigans|962 Lovefool|983 My Favourite Game
No Doubt|962 Don't Speak|023 Hella Good
Meredith Brooks|973 Bitch
Savage Garden|972 Truly Madly Deeply|993 I Knew I Loved You|973 To the Moon and Back
Texas|973 Say What You Want
Lighthouse Family|963 Lifted
Sixpence None the Richer|992 Kiss Me
Goo Goo Dolls|982 Iris
New Radicals|992 You Get What You Give
Tina Cousins|993 Pray
Emilia|982 Big Big World
Lene Marlin|993 Unforgivable Sinner
Melanie C|002 Never Be the Same Again
Geri Halliwell|012 It's Raining Men|993 Mi chico latino
Atomic Kitten|012 Whole Again
A1|003 Take On Me
S Club 7|993 Bring It All Back
O-Town|013 All or Nothing
Liberty X|023 Just a Little
Sugababes|023 Round Round|053 Push the Button
Girls Aloud|043 The Show
Natasha Bedingfield|042 These Words|043 Unwritten
KT Tunstall|052 Suddenly I See
Corinne Bailey Rae|063 Put Your Records On
Orson|063 No Tomorrow
The Fray|063 How to Save a Life
Amy Macdonald|072 This Is the Life
Colbie Caillat|073 Bubbly
Gabriella Cilmi|082 Sweet About Me
Stefanie Heinzmann|083 My Man Is a Mean Man
Aura Dione|093 I Will Love You Monday
Marit Larsen|092 If a Song Could Get Me You
Milow|083 Ayo Technology
Owl City|092 Fireflies
Taio Cruz|103 Dynamite
Kesha|092 TiK ToK
Ellie Goulding|122 Lights|152 Love Me like You Do
Birdy|112 Skinny Love
Lykke Li|113 I Follow Rivers
Fun.|112 We Are Young
Passenger|122 Let Her Go
James Arthur|162 Say You Won't Let Go|123 Impossible
Lukas Graham|152 7 Years
George Ezra|142 Budapest|182 Shotgun
Anne-Marie|182 2002
Charlie Puth|163 One Call Away|162 We Don't Talk Anymore
Selena Gomez|193 Lose You to Love Me
Ariana Grande|182 No Tears Left to Cry|192 7 Rings
Halsey|182 Without Me
Niall Horan|172 Slow Hands
Conan Gray|203 Heather
Tate McRae|232 Greedy
Gracie Abrams|243 That's So True
Elvis Presley|561 Love Me Tender|562 Don't Be Cruel|591 A Fool Such as I|601 It's Now or Never|602 Are You Lonesome Tonight?|611 Can't Help Falling in Love|611 Surrender
Frank Sinatra|532 Young at Heart|552 Love and Marriage|571 All the Way|593 High Hopes
Dean Martin|532 That's Amore|552 Memories Are Made of This|582 Volare|643 Everybody Loves Somebody
Nat King Cole|542 Smile|511 Too Young|573 Stardust
Perry Como|572 Magic Moments|582 Catch a Falling Star
Bobby Darin|581 Splish Splash|591 Mack the Knife|591 Dream Lover|602 Beyond the Sea
Paul Anka|571 Diana|582 You Are My Destiny|592 Put Your Head on My Shoulder|593 Lonely Boy
Neil Sedaka|592 Oh! Carol|612 Happy Birthday Sweet Sixteen
Connie Francis|582 Who's Sorry Now|582 Stupid Cupid|592 Lipstick on Your Collar
The Platters|551 Only You|551 The Great Pretender|581 Smoke Gets in Your Eyes|562 My Prayer
The Chordettes|541 Mr. Sandman|582 Lollipop
The Everly Brothers|571 Wake Up Little Susie|581 All I Have to Do Is Dream|571 Bye Bye Love|602 Cathy's Clown
Ricky Nelson|582 Poor Little Fool|613 Hello Mary Lou
Brenda Lee|592 Sweet Nothin's|581 Rockin' Around the Christmas Tree|601 I'm Sorry
Doris Day|533 Secret Love
Patti Page|533 (How Much Is) That Doggie in the Window?|503 Tennessee Waltz
Rosemary Clooney|542 Mambo Italiano|543 This Ole House
Harry Belafonte|561 Banana Boat (Day-O)|562 Jamaica Farewell|572 Island in the Sun
The Drifters|592 There Goes My Baby|602 Save the Last Dance for Me
Frankie Avalon|592 Venus
The Teddy Bears|583 To Know Him Is to Love Him
The Fleetwoods|593 Come Softly to Me
Santo & Johnny|592 Sleep Walk
Phil Phillips|593 Sea of Love
Vicky Leandros|722 Après toi
Tony Christie|723 Sweet September
Fools Garden|952 Lemon Tree|963 Wild Days
Zoe Wees|202 Control
Leony|212 Faded Love
Nico Santos|182 Rooftop
Michael Schulte|182 You Let Me Walk Alone
Reamonn|002 Supergirl
#Rock
The Rolling Stones|651 (I Can't Get No) Satisfaction|661 Paint It Black|682 Jumpin' Jack Flash|731 Angie|811 Start Me Up|692 Honky Tonk Women|712 Brown Sugar|782 Miss You|943 Love Is Strong|643 Time Is on My Side|652 Get Off of My Cloud|662 Ruby Tuesday|663 Under My Thumb|743 It's Only Rock 'n Roll|803 Emotional Rescue
The Who|652 My Generation|713 Baba O'Riley|663 Substitute|693 Pinball Wizard
The Kinks|642 You Really Got Me|703 Lola|663 Sunny Afternoon|653 Tired of Waiting for You
The Animals|641 The House of the Rising Sun
The Doors|672 Light My Fire|713 Riders on the Storm
Jimi Hendrix|672 Hey Joe|683 All Along the Watchtower|673 Purple Haze
Steppenwolf|681 Born to Be Wild
Creedence Clearwater Revival|691 Proud Mary|691 Bad Moon Rising|702 Have You Ever Seen the Rain|693 Fortunate Son|703 Lookin' Out My Back Door|692 Green River|702 Up Around the Bend
Deep Purple|721 Smoke on the Water
Led Zeppelin|711 Stairway to Heaven|692 Whole Lotta Love
Queen|741 Killer Queen|751 Bohemian Rhapsody|762 Somebody to Love|771 We Will Rock You|771 We Are the Champions|781 Don't Stop Me Now|791 Crazy Little Thing Called Love|801 Another One Bites the Dust|811 Under Pressure|841 Radio Ga Ga|841 I Want to Break Free|862 A Kind of Magic|891 I Want It All|912 The Show Must Go On|863 Friends Will Be Friends|842 Hammer to Fall|743 Seven Seas of Rhye|763 You're My Best Friend|783 Fat Bottomed Girls|893 Breakthru|893 The Miracle|913 Innuendo|953 Heaven for Everyone
David Bowie|692 Space Oddity|772 "Heroes"|831 Let's Dance|803 Ashes to Ashes|722 Starman|753 Young Americans|803 Fashion|843 Blue Jean|873 Day-In Day-Out
Status Quo|771 Rockin' All Over the World|861 In the Army Now|793 Whatever You Want
Sweet|731 The Ballroom Blitz|732 Block Buster!|752 Fox on the Run
Slade|733 Cum On Feel the Noize
Fleetwood Mac|771 Go Your Own Way|771 Dreams|872 Everywhere|872 Little Lies
Eagles|761 Hotel California|723 Take It Easy
Lynyrd Skynyrd|741 Sweet Home Alabama
AC/DC|791 Highway to Hell|801 Back in Black|902 Thunderstruck|802 You Shook Me All Night Long|813 For Those About to Rock
Dire Straits|782 Sultans of Swing|851 Money for Nothing|852 Walk of Life|853 Brothers in Arms|803 Romeo and Juliet|823 Private Investigations|913 Calling Elvis
The Police|782 Roxanne|831 Every Breath You Take|792 Message in a Bottle
Sting|872 Englishman in New York|932 Fields of Gold
Supertramp|792 The Logical Song|773 Give a Little Bit|742 Dreamer|793 Breakfast in America|822 It's Raining Again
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
Genesis|912 I Can't Dance|862 Invisible Touch|832 Mama|863 Land of Confusion|913 No Son of Mine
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
Kings of Leon|081 Sex on Fire|081 Use Somebody|103 Radioactive
Maroon 5|042 This Love|111 Moves Like Jagger|121 Payphone|141 Sugar|171 Girls Like You
Imagine Dragons|121 Radioactive|171 Believer|171 Thunder|132 Demons
OneRepublic|061 Apologize|131 Counting Stars|222 I Ain't Worried
Train|012 Drops of Jupiter|091 Hey, Soul Sister
Måneskin|211 Zitti e buoni|212 I Wanna Be Your Slave
The Yardbirds|653 For Your Love
Them|643 Gloria
The Troggs|662 Wild Thing
Spencer Davis Group|663 Gimme Some Lovin'
Procol Harum|672 A Whiter Shade of Pale
Jefferson Airplane|673 Somebody to Love
Cream|683 Sunshine of Your Love|683 White Room
Iron Butterfly|683 In-A-Gadda-Da-Vida
Joe Cocker|682 With a Little Help from My Friends|822 Up Where We Belong|862 You Can Leave Your Hat On|872 Unchain My Heart
Shocking Blue|692 Venus
The Guess Who|703 American Woman
Free|702 All Right Now
Santana|703 Black Magic Woman
Golden Earring|732 Radar Love
Uriah Heep|713 Lady in Black
Nazareth|752 Love Hurts|773 This Flight Tonight
Thin Lizzy|762 The Boys Are Back in Town|733 Whiskey in the Jar
Boston|762 More Than a Feeling
Kansas|772 Dust in the Wind|763 Carry On Wayward Son
Blue Öyster Cult|763 (Don't Fear) The Reaper
Peter Frampton|763 Show Me the Way
Electric Light Orchestra|772 Mr. Blue Sky|763 Livin' Thing|793 Don't Bring Me Down|813 Hold On Tight
Manfred Mann's Earth Band|763 Blinded by the Light|783 Davy's on the Road Again
Alan Parsons Project|822 Eye in the Sky|803 Games People Play
Foreigner|841 I Want to Know What Love Is|813 Urgent|812 Waiting for a Girl Like You
Journey|812 Don't Stop Believin'
REO Speedwagon|802 Keep On Loving You
Asia|823 Heat of the Moment
Pat Benatar|833 Love Is a Battlefield|803 Hit Me with Your Best Shot
Blondie|781 Heart of Glass|802 Call Me|803 Atomic|803 The Tide Is High|992 Maria
The Pretenders|793 Brass in Pocket|863 Don't Get Me Wrong
Talking Heads|853 Road to Nowhere|773 Psycho Killer
The Knack|792 My Sharona
The Cars|842 Drive
Peter Gabriel|862 Sledgehammer|803 Games Without Frontiers|863 Don't Give Up
Marillion|852 Kayleigh
Big Country|833 In a Big Country
Simple Minds|851 Don't You (Forget About Me)|853 Alive and Kicking|893 Belfast Child
INXS|872 Need You Tonight|883 Never Tear Us Apart
Midnight Oil|872 Beds Are Burning
Cutting Crew|862 (I Just) Died in Your Arms
Mr. Mister|852 Broken Wings|853 Kyrie
Starship|852 We Built This City|873 Nothing's Gonna Stop Us Now
Heart|873 Alone
Whitesnake|872 Here I Go Again|873 Is This Love
Def Leppard|872 Pour Some Sugar on Me|923 Let's Get Rocked
Poison|883 Every Rose Has Its Thorn
Mr. Big|912 To Be with You
Extreme|912 More Than Words
Ugly Kid Joe|922 Everything About You
Spin Doctors|922 Two Princes
Soul Asylum|922 Runaway Train
Pearl Jam|913 Alive|923 Jeremy
Soundgarden|942 Black Hole Sun
Stone Temple Pilots|933 Plush
Smashing Pumpkins|953 1979|963 Tonight, Tonight
Foo Fighters|973 Everlong|993 Learn to Fly|073 The Pretender
Weezer|943 Buddy Holly|083 Island in the Sun
Counting Crows|933 Mr. Jones
Matchbox Twenty|973 3AM
Semisonic|983 Closing Time
Third Eye Blind|973 Semi-Charmed Life
Skunk Anansie|973 Hedonism
Bush|953 Glycerine
Creed|003 With Arms Wide Open
Lifehouse|013 Hanging by a Moment
3 Doors Down|002 Kryptonite|023 Here Without You
Hoobastank|042 The Reason
Audioslave|023 Like a Stone
Jet|032 Are You Gonna Be My Girl
The Darkness|032 I Believe in a Thing Called Love
The Hives|023 Hate to Say I Told You So
Wolfmother|063 Joker and the Thief
Keane|042 Somewhere Only We Know|043 Everybody's Changing
Travis|993 Why Does It Always Rain on Me?|013 Sing
Stereophonics|053 Dakota
Muse|063 Starlight|093 Uprising|062 Supermassive Black Hole
Razorlight|063 America
The Script|083 The Man Who Can't Be Moved|103 For the First Time
The Black Keys|112 Lonely Boy
Royal Blood|143 Figure It Out
Greta Van Fleet|173 Highway Tune
Bill Haley & His Comets|541 Rock Around the Clock|562 See You Later, Alligator|542 Shake, Rattle and Roll
Elvis Presley|561 Heartbreak Hotel|561 Hound Dog|571 Jailhouse Rock|571 All Shook Up|562 Blue Suede Shoes|581 King Creole|582 Hard Headed Woman
Chuck Berry|581 Johnny B. Goode|562 Roll Over Beethoven|551 Maybellene|572 Rock and Roll Music|582 Sweet Little Sixteen|642 You Never Can Tell
Little Richard|551 Tutti Frutti|562 Long Tall Sally|582 Good Golly Miss Molly|572 Lucille
Jerry Lee Lewis|571 Great Balls of Fire|572 Whole Lotta Shakin' Goin On
Buddy Holly|572 Peggy Sue|582 Everyday|593 It Doesn't Matter Anymore
The Crickets|571 That'll Be the Day|573 Oh, Boy!
Gene Vincent|562 Be-Bop-A-Lula
Eddie Cochran|582 Summertime Blues|592 C'mon Everybody
Carl Perkins|563 Blue Suede Shoes
Fats Domino|561 Blueberry Hill|552 Ain't That a Shame
Danny & the Juniors|582 At the Hop
Link Wray|583 Rumble
Dion|612 Runaround Sue|612 The Wanderer
Nina Hagen|803 African Reggae
Die Toten Hosen|903 Azzurro
Scorpions|773 He's a Woman, She's a Man
Rammstein|093 Pussy
Beatsteaks|043 Hand in Hand|073 Jane Became Insane|113 Milk & Honey
H-Blockx|943 Risin' High|952 Little Girl
Guano Apes|973 Open Your Eyes|002 Lords of the Boards
Fury in the Slaughterhouse|923 Time to Wonder|943 Radio Orchid
Donots|083 Stop the Clocks
Die Happy|023 Supersonic Speed
#Metal & Punk
Black Sabbath|701 Paranoid|713 Iron Man|703 War Pigs
Motörhead|801 Ace of Spades|803 Overkill
Iron Maiden|821 Run to the Hills|822 The Number of the Beast|843 2 Minutes to Midnight|803 Running Free|803 Wrathchild|853 Aces High|883 Can I Play with Madness|923 Fear of the Dark
Judas Priest|802 Breaking the Law|803 Living After Midnight|903 Painkiller
Twisted Sister|841 We're Not Gonna Take It
Metallica|911 Enter Sandman|911 Nothing Else Matters|912 The Unforgiven|862 Master of Puppets|882 One|841 For Whom the Bell Tolls|843 Fade to Black|963 Until It Sleeps|993 Whiskey in the Jar|083 The Day That Never Comes
Manowar|843 Warriors of the World
Helloween|873 I Want Out
Rage Against the Machine|921 Killing in the Name
System of a Down|012 Chop Suey!|012 Toxicity|052 B.Y.O.B.
Limp Bizkit|002 Rollin'|012 Behind Blue Eyes
Korn|993 Freak on a Leash
Slipknot|023 Duality
Disturbed|152 The Sound of Silence|003 Down with the Sickness
Marilyn Manson|962 The Beautiful People|012 Tainted Love
Papa Roach|001 Last Resort
Slayer|863 Raining Blood
Megadeth|903 Holy Wars|923 Symphony of Destruction|863 Peace Sells
Pantera|923 Walk
Ramones|762 Blitzkrieg Bop|803 Rock 'n' Roll High School|773 Sheena Is a Punk Rocker|893 Pet Sematary
Sex Pistols|772 Anarchy in the U.K.|772 God Save the Queen|773 Pretty Vacant
The Clash|812 Should I Stay or Should I Go|791 London Calling|773 White Riot|792 Rock the Casbah
The Offspring|981 Pretty Fly (for a White Guy)|943 Self Esteem|993 Why Don't You Get a Job?
Blink-182|993 All the Small Things|993 What's My Age Again?
Sum 41|013 Fat Lip|012 In Too Deep
My Chemical Romance|062 Welcome to the Black Parade
Fall Out Boy|053 Sugar, We're Goin Down|153 Centuries
Paramore|073 Misery Business
Dio|833 Holy Diver
Ozzy Osbourne|802 Crazy Train|913 No More Tears|913 Mama, I'm Coming Home
Accept|823 Balls to the Wall|823 Fast as a Shark
Saxon|803 Wheels of Steel
W.A.S.P.|843 I Wanna Be Somebody
Anthrax|873 Indians
Sepultura|963 Roots Bloody Roots
Faith No More|902 Epic|923 Easy
Deftones|003 Change (In the House of Flies)
Linkin Park|001 Crawling|033 Faint|042 Breaking the Habit
Nightwish|043 Nemo|073 Amaranth
Within Temptation|023 Mother Earth|043 Stand My Ground
HIM|012 Join Me in Death|053 Wings of a Butterfly
The Rasmus|032 In the Shadows
Lordi|062 Hard Rock Hallelujah
Sabaton|123 Ghost Division
Powerwolf|153 Army of the Night
Volbeat|083 Maybellene i Hofteholder|133 Lola Montez
Ghost|192 Mary on a Cross
The Stranglers|823 Golden Brown
Buzzcocks|783 Ever Fallen in Love
The Undertones|783 Teenage Kicks
Billy Talent|063 Red Flag|073 Fallen Leaves
Good Charlotte|023 Lifestyles of the Rich and Famous
Simple Plan|023 I'm Just a Kid|043 Welcome to My Life
Jimmy Eat World|013 The Middle
Wheatus|002 Teenage Dirtbag
Bowling for Soup|043 1985
#Indie
The Cure|852 Close to Me|922 Friday I'm in Love|873 Just Like Heaven|803 A Forest|802 Boys Don't Cry|893 Lullaby
The Smiths|843 This Charming Man|863 There Is a Light That Never Goes Out|843 How Soon Is Now?|853 The Boy with the Thorn in His Side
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
New Order|832 Blue Monday|873 True Faith
Joy Division|803 Love Will Tear Us Apart
Pixies|883 Where Is My Mind?|893 Here Comes Your Man
Sonic Youth|903 Kool Thing
The Stone Roses|893 I Wanna Be Adored
Primal Scream|903 Loaded
Pulp|952 Common People|953 Disco 2000
Suede|963 Trash
Supergrass|952 Alright
The Lightning Seeds|963 Three Lions
Ash|963 Girl from Mars
Belle and Sebastian|983 The Boy with the Arab Strap
Interpol|043 Evil
Editors|053 Munich
The Libertines|043 Can't Stand Me Now
Maxïmo Park|053 Apply Some Pressure
The Wombats|073 Let's Dance to Joy Division
Vampire Weekend|083 A-Punk
The Ting Tings|082 That's Not My Name
Empire of the Sun|083 Walking on a Dream|083 We Are the People
The xx|093 Intro
Phoenix|093 1901|093 Lisztomania
Arcade Fire|043 Rebellion (Lies)|073 No Cars Go
Modest Mouse|043 Float On
Death Cab for Cutie|053 Soul Meets Body
Snow Patrol|033 Run
The Temper Trap|093 Sweet Disposition
Young the Giant|103 Cough Syrup
The 1975|133 Chocolate
Tame Impala|152 The Less I Know the Better|153 Let It Happen
Mac DeMarco|143 Chamber of Reflection
Cage the Elephant|083 Ain't No Rest for the Wicked
The Neighbourhood|132 Sweater Weather
Portugal. The Man|172 Feel It Still
Wet Leg|213 Chaise Longue
Wolf Alice|173 Don't Delete the Kisses
#Dance
Snap!|901 The Power|921 Rhythm Is a Dancer
2 Unlimited|931 No Limit|912 Get Ready for This|943 Let the Beat Control Your Body|923 Twilight Zone
Haddaway|931 What Is Love|932 Life|943 Rock My Heart
Culture Beat|931 Mr. Vain|933 Got to Get It
Dr. Alban|921 It's My Life
Ace of Base|921 All That She Wants|931 The Sign|952 Beautiful Life|943 Don't Turn Around|983 Cruel Summer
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
Black Box|892 Ride on Time
C+C Music Factory|901 Gonna Make You Sweat
Crystal Waters|913 Gypsy Woman
The KLF|913 3 a.m. Eternal|913 What Time Is Love?
SNAP!|923 Exterminate
Twenty 4 Seven|933 Slave to the Music
Magic Affair|933 Omen III
E-Rotic|943 Max Don't Have Sex with Your Ex
Maxx|943 Get-A-Way
Loft|933 Love Is Magic
Intermission|933 Piece of My Heart
DJ BoBo|932 Somebody Dance with Me|943 Love Is All Around|963 Freedom|973 Pray
Mr. President|962 Coco Jamboo
Blümchen|953 Herz an Herz|963 Boomerang
Scatman John|952 Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|953 Scatman's World
Whigfield|942 Saturday Night
Pharao|943 There Is a Star
Alexia|973 Uh La La La
N-Trance|943 Set You Free
Livin' Joy|943 Dreamer
Alex Party|943 Don't Give Me Your Life
Gala|962 Freed from Desire
BBE|963 7 Days and One Week
DJ Quicksilver|973 Bellissima
Nalin & Kane|983 Beachball
Ultra Naté|972 Free
Ann Lee|993 2 Times
Mauro Picotto|993 Lizard
Fragma|012 Toca's Miracle
Madison Avenue|003 Don't Call Me Baby
Sophie Ellis-Bextor|012 Murder on the Dancefloor
Kosheen|013 Hide U
Sylver|013 Turn the Tide
Ian Van Dahl|013 Castles in the Sky
DJ Sammy|022 Heaven
Lasgo|013 Something
Milk & Sugar|013 Love Is in the Air
Room 5|033 Make Luv
Junior Senior|033 Move Your Feet
Sunset Strippers|053 Falling Stars
Bob Sinclar|052 World, Hold On|052 Love Generation
Supermode|063 Tell Me Why
Mylo|053 Drop the Pressure
Yves Larock|073 Rise Up
Inna|093 Hot
Edward Maya|092 Stereo Love
Alexandra Stan|112 Mr. Saxobeat
Duck Sauce|102 Barbra Streisand
LMFAO|112 Party Rock Anthem|112 Sexy and I Know It
Asaf Avidan|123 One Day / Reckoning Song
Klingande|133 Jubel
Bakermat|143 Teach Me
Mr. Probz|132 Waves
Duke Dumont|143 Ocean Drive
DJ Snake|141 Turn Down for What|162 Let Me Love You
Jax Jones|173 You Don't Know Me
Gesaffelstein|133 Pursuit
Peggy Gou|232 (It Goes Like) Nanana
Becky Hill|213 Remember
Joel Corry|202 Head & Heart
Regard|192 Ride It
Imanbek|203 Roses
#Techno & Electronic
Kraftwerk|742 Autobahn|782 Das Model|833 Tour de France|753 Radioaktivität|773 Trans-Europa Express|783 Die Roboter|813 Computerliebe
Jean-Michel Jarre|772 Oxygène, Pt. 4|813 Magnetic Fields, Pt. 2
MARRS|873 Pump Up the Volume
Technotronic|891 Pump Up the Jam
The Prodigy|961 Firestarter|962 Breathe|973 Smack My Bitch Up|913 Charly|913 Everybody in the Place|943 No Good|943 Voodoo People
Underworld|953 Born Slippy .NUXX
Marusha|942 Somewhere over the Rainbow
U96|911 Das Boot
Westbam|973 Sonic Empire
Members of Mayday|023 10 in 01|933 The Day X
Fatboy Slim|983 Praise You|982 Right Here, Right Now
The Chemical Brothers|992 Hey Boy Hey Girl
Moby|992 Porcelain|992 Why Does My Heart Feel So Bad?
Paul van Dyk|983 For an Angel
Tiësto|043 Adagio for Strings
Paul Kalkbrenner|082 Sky and Sand|083 Aaron|153 Cloud Rider
Deadmau5|083 Strobe
Skrillex|103 Scary Monsters and Nice Sprites
Fisher|183 Losing It
Fred again..|223 Delilah (Pull Me Out of This)
Vangelis|773 Pulstar|813 Chariots of Fire
Giorgio Moroder|773 From Here to Eternity
Yello|833 I Love You|853 Oh Yeah|883 The Race
Front 242|883 Headhunter
Harold Faltermeyer|852 Axel F
Jan Hammer|853 Crockett's Theme
Yazz|882 The Only Way Is Up
Inner City|883 Good Life|883 Big Fun
808 State|893 Pacific State
Orbital|903 Chime
LFO|903 LFO
Quadrophonia|913 Quadrophonia
L.A. Style|913 James Brown Is Dead
Charly Lownoise & Mental Theo|953 Wonderful Days
Jam & Spoon|943 Right in the Night
Sven Väth|943 L'Esperanza
Dune|953 Hardcore Vibes
Leftfield|953 Open Up
Goldie|953 Inner City Life
Roni Size|973 Brown Paper Bag
Aphex Twin|993 Windowlicker
Zombie Nation|992 Kernkraft 400
Kai Tracid|013 Too Many Times
Cosmic Gate|013 Exploration of Space
Safri Duo|012 Played-A-Live (The Bongo Song)
Felix da Housecat|013 Silver Screen Shower Scene
Tiga|023 Sunglasses at Night
Vitalic|013 La Rock 01
Justice|073 D.A.N.C.E.|063 We Are Your Friends
Boys Noize|093 Jeffer
Pendulum|103 Watercolour|083 Propane Nightmares
Disclosure|132 Latch|132 White Noise
Flume|162 Never Be like You
Boris Brejcha|153 Gravity
Charlotte de Witte|183 The Age of Love
ARTBAT|193 Upperground
Camelphat|172 Cola
#Hip-Hop
The Sugarhill Gang|791 Rapper's Delight
Grandmaster Flash & the Furious Five|822 The Message
Run-DMC|861 Walk This Way|833 It's Like That|863 It's Tricky|843 Rock Box
Beastie Boys|862 (You Gotta) Fight for Your Right|983 Intergalactic
Salt-N-Pepa|871 Push It|932 Whatta Man|913 Let's Talk About Sex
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
Jay-Z|091 Empire State of Mind|042 99 Problems|983 Hard Knock Life|013 Izzo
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
Kurtis Blow|803 The Breaks
Afrika Bambaataa|823 Planet Rock
LL Cool J|873 I Need Love|953 Doin' It
Eric B. & Rakim|873 Paid in Full
Public Enemy|893 Fight the Power|883 Don't Believe the Hype
N.W.A|883 Straight Outta Compton
De La Soul|893 Me Myself and I
Tone Lōc|892 Wild Thing|893 Funky Cold Medina
Young MC|893 Bust a Move
DJ Jazzy Jeff & the Fresh Prince|913 Summertime
Naughty by Nature|913 O.P.P.|923 Hip Hop Hooray
Kris Kross|922 Jump
Arrested Development|923 People Everyday|923 Tennessee
A Tribe Called Quest|903 Can I Kick It?
Wu-Tang Clan|933 C.R.E.A.M.
Nas|943 The World Is Yours|023 I Can
Skee-Lo|952 I Wish
Montell Jordan|953 This Is How We Do It
Busta Rhymes|963 Woo Hah!!
Bone Thugs-n-Harmony|963 Tha Crossroads
MC Solaar|943 Nouveau Western
DMX|993 Party Up
Xzibit|003 X
Ja Rule|013 Always on Time
Cam'ron|023 Oh Boy
Sean Paul|023 Like Glue
Chingy|033 Right Thurr
Terror Squad|043 Lean Back
The Game|053 Hate It or Love It
Chamillionaire|063 Ridin'
T.I.|082 Live Your Life
Lil Wayne|082 Lollipop|083 A Milli
M.I.A.|072 Paper Planes
Kid Cudi|082 Day 'n' Nite
B.o.B|102 Airplanes|102 Nothin' on You
Tinie Tempah|103 Pass Out
ASAP Rocky|133 Fuckin' Problems
Childish Gambino|182 This Is America
Desiigner|163 Panda
Rae Sremmurd|162 Black Beatles
Migos|173 Bad and Boujee
XXXTentacion|183 Sad!
Juice WRLD|183 Lucid Dreams
Jack Harlow|223 First Class
Doja Cat|232 Paint the Town Red
Central Cee|223 Doja
#Deutschrap
Die Fantastischen Vier|921 Die da!?!|951 Sie ist weg|991 MfG|041 Troy|042 Sommerregen|952 Populär|923 Saft|933 Zu geil für diese Welt|993 Buenos Días Messias|992 Le Smou|073 Ernten was man säht|103 Gebt uns ruhig die Schuld|141 25 Jahre
Fettes Brot|951 Nordisch by Nature|962 Jein|012 Schwule Mädchen|051 Emanuela|013 The Grosser|053 An Tagen wie diesen|083 Bettina, zieh dir bitte etwas an
Fünf Sterne deluxe|003 Die Leude
Freundeskreis|972 A-N-N-A|993 Mit dir
Absolute Beginner|982 Liebes Lied|033 Gustav Gans|982 Hammerhart|983 Füchse|163 Ahnma
Sabrina Setlur|972 Du liebst mich nicht
Tic Tac Toe|962 Verpiss dich|971 Warum?
Dynamite Deluxe|003 Wie jetzt?
Samy Deluxe|013 Weck mich auf
Sido|042 Mein Block|091 Hey du!|151 Astronaut|143 Bilder im Kopf|092 Der Himmel soll warten|062 Ein Teil von mir
Bushido|063 Von der Skyline zum Bordstein zurück|072 Alles wird gut|083 Für immer jung
Peter Fox|081 Haus am See|082 Alles neu|083 Schwarz zu blau|221 Zukunft Pink
Seeed|052 Aufstehn|122 Augenbling|001 Dickes B
Jan Delay|061 Klar|092 Oh Jonny|062 Für immer und dich
Deichkind|083 Remmidemmi|153 So 'ne Musik|123 Leider geil
Marteria|142 Lila Wolken|143 OMG!|102 Verstrahlt|142 Kids
Cro|111 Easy|121 Du|141 Traum|122 Einmal um die Welt|113 Hi Kids
Casper|113 So perfekt|113 Auf und davon
Marteria & Casper|182 Champion Sound
Kraftklub|113 Songs für Liam
Capital Bra|182 Melodien|182 One Night Stand|181 Cherry Lady|183 5 Songs in einer Nacht
Apache 207|191 Roller|231 Komet|203 Bläulich
Shirin David|192 Gib ihm|201 Ich darf das|241 Bauch Beine Po
Samra|193 Tilidin
Bonez MC|163 Palmen aus Plastik
RAF Camora|173 Primo
Juju|191 Vermissen
Ski Aggu|232 Friesenjung
Nina Chuba|221 Wildberry Lillet
01099|223 Glücklich
Die Firma|983 Die Eine
Massive Töne|023 Cruisen
Blumentopf|973 6 Meter 90
Cora E.|963 Schlüsselkind
Moses Pelham|983 Mein Glück
Xavier Naidoo & Kool Savas|123 Schau nicht mehr zurück
Kool Savas|023 Haus & Boot
Eko Fresh|033 König von Deutschland
Fler|053 NDW 2005
K.I.Z|152 Hurra die Welt geht unter|093 Das System
Alligatoah|132 Willst du
Genetikk|133 Liebs oder lass es
Kollegah|133 Du bist Boss
Haftbefehl|143 Ich rolle mit meim Besten
SXTN|173 Von Party zu Party
Gzuz|183 Was hast du gedacht
Ufo361|183 Beverly Hills
Summer Cem|183 Tamam Tamam
Mero|183 Baller los
Kontra K|153 Erfolg ist kein Glück
Luciano|213 Beautiful Girl
Badmómzjay|213 Tu nicht so
Provinz|203 Wenn die Party vorbei ist
#Soul & R&B
Aretha Franklin|671 Respect|682 Think|683 I Say a Little Prayer|673 (You Make Me Feel Like) A Natural Woman|673 Chain of Fools
Otis Redding|682 (Sittin' On) The Dock of the Bay
Sam & Dave|673 Soul Man
Marvin Gaye|682 I Heard It Through the Grapevine|821 Sexual Healing|713 What's Going On|732 Let's Get It On
The Supremes|642 Baby Love|663 You Can't Hurry Love|653 Stop! In the Name of Love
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
Sam Cooke|643 A Change Is Gonna Come|602 Wonderful World|572 You Send Me
Ray Charles|612 Hit the Road Jack|623 I Can't Stop Loving You|591 What'd I Say
Wilson Pickett|653 In the Midnight Hour|662 Mustang Sally
Martha and the Vandellas|643 Dancing in the Street
Smokey Robinson & the Miracles|673 The Tears of a Clown
Marvin Gaye & Tammi Terrell|672 Ain't No Mountain High Enough
Etta James|603 At Last
Curtis Mayfield|723 Superfly
Isaac Hayes|712 Theme from Shaft
The Staple Singers|723 I'll Take You There
Harold Melvin & the Blue Notes|723 If You Don't Know Me by Now
The Delfonics|703 Didn't I (Blow Your Mind This Time)
Roberta Flack|732 Killing Me Softly with His Song
Gladys Knight & the Pips|733 Midnight Train to Georgia
Minnie Riperton|753 Lovin' You
Commodores|772 Easy|783 Three Times a Lady|853 Nightshift
Diana Ross|801 Upside Down|803 I'm Coming Out|863 Chain Reaction
Patti LaBelle|843 New Attitude
Billy Ocean|852 When the Going Gets Tough|842 Caribbean Queen|883 Get Outta My Dreams
Anita Baker|863 Sweet Love
Luther Vandross|813 Never Too Much
Soul II Soul|892 Back to Life
Neneh Cherry|882 Buffalo Stance|942 7 Seconds
Bobby Brown|883 My Prerogative
Vanessa Williams|923 Save the Best for Last
SWV|923 Weak
Shanice|912 I Love Your Smile
Janet Jackson|932 That's the Way Love Goes|863 What Have You Done for Me Lately|973 Together Again
Brandy & Monica|982 The Boy Is Mine
Aaliyah|002 Try Again
Kelis|032 Milkshake
Blu Cantrell|033 Breathe
Jamelia|033 Superstar
Ciara|043 Goodies
Mario|043 Let Me Love You
Akon|062 Smack That|072 Don't Matter
Jordin Sparks|083 No Air
Estelle|082 American Boy
Janelle Monáe|103 Tightrope
Frank Ocean|123 Thinkin Bout You
Miguel|123 Adorn
Leon Bridges|153 Coming Home
H.E.R.|183 Best Part
Victoria Monét|233 On My Mama
Raye|231 Escapism
Tyla|232 Water
The Coasters|583 Yakety Yak|592 Charlie Brown
The Penguins|543 Earth Angel
Frankie Lymon & The Teenagers|562 Why Do Fools Fall in Love
The Del-Vikings|573 Come Go with Me
Jackie Wilson|582 Lonely Teardrops|572 Reet Petite
LaVern Baker|563 Jim Dandy
The Isley Brothers|592 Shout
Screamin' Jay Hawkins|563 I Put a Spell on You
Peggy Lee|582 Fever
Nina Simone|582 My Baby Just Cares for Me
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
Sly & the Family Stone|683 Everyday People
Wild Cherry|762 Play That Funky Music
Parliament|753 Give Up the Funk
Ohio Players|753 Love Rollercoaster
Average White Band|743 Pick Up the Pieces
Van McCoy|752 The Hustle
Carl Douglas|741 Kung Fu Fighting
The Hues Corporation|743 Rock the Boat
Thelma Houston|773 Don't Leave Me This Way
Heatwave|773 Boogie Nights
Silver Convention|752 Fly, Robin, Fly
Rose Royce|763 Car Wash
Tavares|763 Heaven Must Be Missing an Angel
Evelyn King|783 Shame
Alicia Bridges|783 I Love the Nightlife
A Taste of Honey|783 Boogie Oogie Oogie
Sylvester|783 You Make Me Feel (Mighty Real)
Cheryl Lynn|783 Got to Be Real
Michael Zager Band|783 Let's All Chant
Eruption|782 One Way Ticket|783 I Can't Stand the Rain
Arabesque|803 Marigot Bay
Dee D. Jackson|783 Automatic Lover
Voyage|783 From East to West
GQ|793 Disco Nights
McFadden & Whitehead|793 Ain't No Stoppin' Us Now
The Gap Band|803 Oops Up Side Your Head
Stacy Lattisaw|803 Jump to the Beat
The Whispers|803 And the Beat Goes On
Shalamar|823 A Night to Remember
Imagination|813 Body Talk|823 Just an Illusion
Zapp|803 More Bounce to the Ounce
Cameo|862 Word Up!
Midnight Star|843 Operator
Indeep|823 Last Night a D.J. Saved My Life
George Benson|802 Give Me the Night
Herbie Hancock|833 Rockit
Breakbot|103 Baby I'm Yours
Parcels|173 Tieduprightnow
#Deutsche Schlager
Freddy Quinn|622 Junge, komm bald wieder|562 Heimweh|591 Die Gitarre und das Meer|562 Heimatlos
Drafi Deutscher|651 Marmor, Stein und Eisen bricht
Roy Black|691 Ganz in Weiß|712 Schön ist es auf der Welt zu sein|652 Du bist nicht allein|723 Für dich allein
Peter Alexander|761 Die kleine Kneipe|773 Das ganze Leben ist ein Quiz|713 Und manchmal weinst du sicher ein paar Tränen|783 Feierabend|553 Ich weiß, was dir fehlt
Udo Jürgens|661 Merci, Chérie|741 Griechischer Wein|771 Aber bitte mit Sahne|771 Mit 66 Jahren|751 Ein ehrenwertes Haus|822 Ich war noch niemals in New York|702 Anuschka|673 Siebzehn Jahr, blondes Haar|782 Buenos días, Argentina|943 Cafe Größenwahn
Siw Malmkvist|642 Liebeskummer lohnt sich nicht
Manuela|632 Schuld war nur der Bossa Nova
Connie Francis|602 Die Liebe ist ein seltsames Spiel
Peggy March|652 Mit 17 hat man noch Träume
Ricky Shayne|692 Ich sprenge alle Ketten
Daliah Lavi|713 Oh, wann kommst du?
Katja Ebstein|702 Wunder gibt es immer wieder|803 Theater|713 Diese Welt|703 Und wenn ein neuer Tag erwacht
Rex Gildo|721 Fiesta Mexicana|683 Dondolo|743 Der letzte Sirtaki
Tony Marshall|712 Schöne Maid
Heino|713 Blau blüht der Enzian|892 Enzian
Chris Roberts|713 Ich bin verliebt in die Liebe|702 Du kannst nicht immer 17 sein
Michael Holm|701 Mendocino|742 Tränen lügen nicht|743 Nur ein Kuss, Maddalena|773 Musst du jetzt gerade gehen, Lucille
Mary Roos|723 Arizona Man|753 Nur die Liebe lässt uns leben
Vicky Leandros|741 Theo, wir fahr'n nach Lodz|712 Ich hab' die Liebe geseh'n|742 Die Bouzouki klang durch die Sommernacht
Juliane Werding|722 Am Tag, als Conny Kramer starb|863 Stimmen im Wind
Bata Illic|723 Michaela
Christian Anders|723 Es fährt ein Zug nach Nirgendwo|693 Geh' nicht vorbei
Cindy & Bert|733 Immer wieder sonntags
Jürgen Marcus|721 Eine neue Liebe ist wie ein neues Leben|753 Ein Festival der Liebe|743 Ein Lied zieht hinaus in die Welt
Howard Carpendale|742 Das schöne Mädchen von Seite 1|751 Ti amo|842 Hello Again|781 Nachts, wenn alles schläft|773 Tür an Tür mit Alice|813 Wem erzählst du nach mir deine Träume
Bernd Clüver|731 Der Junge mit der Mundharmonika|763 Mike und sein Freund
Nicki|833 Samstag Nacht|863 Wenn i mit dir tanz
Marianne Rosenberg|751 Er gehört zu mir|762 Marleen|753 Ich bin wie du|703 Mr. Paul McCartney
Wolfgang Petry|962 Verlieben, verloren, vergessen, verzeih'n|971 Wahnsinn|962 Bronze, Silber und Gold|983 Weiß der Geier|832 Der Himmel brennt|993 Die längste Single der Welt|763 Sommer in der Stadt|973 Jessica
Andrea Jürgens|773 Und dabei liebe ich euch beide
Roland Kaiser|801 Santa Maria|802 Dich zu lieben|771 Sieben Fässer Wein|141 Warum hast du nicht nein gesagt|822 Manchmal möchte ich schon mit dir|812 Lieb mich ein letztes Mal|803 Joana|862 Midnight Lady|923 Südlich von mir|163 Kein Grund zu bleiben
Peter Maffay|701 Du|763 Und es war Sommer
Costa Cordalis|761 Anita
Jürgen Drews|761 Ein Bett im Kornfeld|992 König von Mallorca
Wencke Myhre|663 Beiß nicht gleich in jeden Apfel|702 Er hat ein knallrotes Gummiboot|683 Flower Power Kleid
Gitte Hænning|631 Ich will 'nen Cowboy als Mann|822 Ich will alles
Ireen Sheer|783 Feuer
Nicole|821 Ein bißchen Frieden
Dschinghis Khan|791 Dschinghis Khan|791 Moskau
G.G. Anderson|813 Mama Lorraine
Andy Borg|822 Adios Amor
Die Flippers|862 Die rote Sonne von Barbados|912 Lotosblume|933 Mona Lisa
Nino de Angelo|831 Jenseits von Eden|893 Flieger
Mireille Mathieu|692 Hinter den Kulissen von Paris|703 An einem Sonntag in Avignon
Demis Roussos|773 Kyrila
Frank Zander|753 Ich trink auf dein Wohl, Marie
Matthias Reim|901 Verdammt, ich lieb' dich|903 Ich hab geträumt von dir|103 Ich liebe dich
Kristina Bach|933 Erst ein Cappuccino
Andrea Berg|971 Du hast mich tausendmal belogen|013 Die Gefühle haben Schweigepflicht|163 Seelenbeben|093 Splitternackt
Michelle|973 Wie Flammen im Wind|013 Wer Liebe lebt|003 So was wie Liebe
Brunner & Brunner|943 Wegen dir
Claudia Jung|933 Je t'aime mon amour|023 Stumme Signale
Guildo Horn|982 Guildo hat euch lieb!
Dieter Thomas Kuhn|973 Es war Sommer
Hansi Hinterseer|943 Du hast mich heut noch nicht geküsst
Semino Rossi|043 Rot sind die Rosen
Helene Fischer|131 Atemlos durch die Nacht|092 Ich will immer wieder... dieses Fieber spür'n|111 Phänomen|131 Fehlerfrei|171 Herzbeben|213 Vamos a Marte|072 Mitten im Paradies|132 Marathon|173 Achterbahn
Andreas Gabalier|111 I sing a Liad für di|132 Amoi seg' ma uns wieder|152 Hulapalu
DJ Ötzi|071 Ein Stern (... der deinen Namen trägt)
Beatrice Egli|132 Mein Herz|143 Auf die Plätze, fertig, ins Glück
Vanessa Mai|163 Wolke 7|172 Regenbogen
Ben Zucker|182 Was für eine geile Zeit|192 Wer sagt das?!
Maite Kelly|162 Sieben Leben für dich|182 Warum hast du nicht nein gesagt
Mickie Krause|072 Schatzi schenk mir ein Foto|001 Zehn nackte Friseusen
Peter Wackel|083 Joana|123 Scheiß drauf!
Isi Glück|223 Delfin
DJ Robin & Schürze|221 Layla
Michael Wendler|083 Sie liebt den DJ
Anna-Maria Zimmermann|103 1000 Träume weit
Kerstin Ott|161 Die immer lacht
Ramon Roselly|203 Eine Nacht
Fantasy|163 Darling
Caterina Valente|603 Itsy Bitsy Teenie Weenie Honolulu-Strand-Bikini|542 Ganz Paris träumt von der Liebe|602 Tschau Tschau Bambina
Gus Backus|612 Da sprach der alte Häuptling der Indianer|623 Der Mann im Mond
Conny Froboess|621 Zwei kleine Italiener|513 Pack die Badehose ein
Lolita|602 Seemann, deine Heimat ist das Meer
Heidi Brühl|603 Wir wollen niemals auseinandergehn
Lale Andersen|603 Ein Schiff wird kommen
Peter Kraus|603 Sugar Baby|582 Tiger
Ted Herold|603 Moonlight
Gitte & Rex Gildo|643 Vom Stadtpark die Laternen
Bernd Spier|643 Das kannst du mir nicht verbieten
Cliff Richard|633 Rote Lippen soll man küssen
Ronny|643 Oh My Darling Caroline
Roy Black & Anita|712 Schön ist es auf der Welt zu sein
France Gall|683 A Banda|693 Ein bisschen Goethe, ein bisschen Bonaparte
Dorthe|683 Sind Sie der Graf von Luxemburg
Freddy Breck|733 Überall auf der Welt|733 Bianca
Lena Valaitis|763 Da kommt José, der Straßenmusikant|813 Johnny Blue
Rainhard Fendrich|802 Strada del sole|883 Macho Macho
Ricky King|763 Verde
Gunter Gabriel|733 Er ist ein Kerl
Truck Stop|773 Ich möcht' so gern Dave Dudley hör'n
Mike Krüger|753 Mein Gott, Walther|803 Der Nippel
Gottlieb Wendehals|812 Polonäse Blankenese
Paola|803 Blue Bayou
Relax|833 Mei, is des schee
Stefan Waggershausen|843 Zu nah am Feuer
Bernhard Brink|773 Liebe auf Zeit
Ibo|852 Ibiza
Wind|852 Für alle|872 Laß die Sonne in dein Herz
Ingrid Peters|863 Über die Brücke geh'n
Olaf Henning|993 Cowboy und Indianer
Brings|143 Kölsche Jung
Höhner|072 Wenn nicht jetzt, wann dann?|023 Viva Colonia
Kastelruther Spatzen|903 Tränen passen nicht zu dir
Patrick Lindner|893 Die kloane Tür zum Paradies
Stefan Mross|893 Heimwehmelodie
Petra Frey|943 Für den Frieden der Welt
Leonard|973 Mein Stern
Francine Jordi|023 Im Garten meiner Seele
Florian Silbereisen|183 Wir brennen durch
voXXclub|132 Rock mi
Nik P.|093 Come On Let's Dance
Christin Stark|183 Rosenfeuer
Mia Julia|172 Endlich wieder Malle
Lorenz Büffel|172 Johnny Däpp
Almklausi|183 Mama Laudaaa
Tim Toupet|082 So ein schöner Tag
Antonia aus Tirol|991 Anton aus Tirol
Vico Torriani|593 Kalkutta liegt am Ganges
Rocco Granata|592 Buona notte bambino
Bill Ramsey|591 Souvenirs|622 Ohne Krimi geht die Mimi nie ins Bett
Margot Eskens|562 Tiritomba
Gerhard Wendland|613 Tanze mit mir in den Morgen
Chris Howland|593 Das hab' ich in Paris gelernt
Bully Buhlan|513 Ich hab noch einen Koffer in Berlin
Hazy Osterwald Sextett|602 Kriminal-Tango
#Deutsch Pop & Rock
Nena|821 Nur geträumt|831 99 Luftballons|842 Irgendwie, irgendwo, irgendwann|832 Leuchtturm|843 ? (Fragezeichen)|832 Kino|823 Ganz oben|842 Rette mich|023 Wunder geschehen|053 Liebe ist
Trio|821 Da Da Da|823 Anna - lassmichrein lassmichraus|823 Bum Bum
Markus|821 Ich will Spaß|823 Kleine Taschenlampe brenn
Extrabreit|822 Hurra, hurra, die Schule brennt|822 Flieger, grüß mir die Sonne|813 Polizisten
Ideal|802 Blaue Augen|803 Berlin|813 Monotonie|813 Eiszeit
Peter Schilling|821 Major Tom (Völlig losgelöst)|833 Die Wüste lebt|833 Terra Titanic
Geier Sturzflug|831 Bruttosozialprodukt|833 Besuchen Sie Europa|833 Pure Lust am Leben
UKW|821 Sommersprossen|823 Ich will
Spider Murphy Gang|811 Skandal im Sperrbezirk|822 Wo bist du?|813 Schickeria|813 Ich schau dich an
Hubert Kah|822 Sternenhimmel|823 Rosemarie|843 Einmal nur mit Erika
Frl. Menke|823 Hohe Berge|823 Tretboot in Seenot|823 Traumboy
Joachim Witt|811 Goldener Reiter|823 Kosmetik
Falco|821 Der Kommissar|851 Rock Me Amadeus|851 Jeanny|862 Coming Home|963 Mutter, der Mann mit dem Koks ist da|822 Maschine brennt|843 Junge Roemer|882 Wiener Blut|921 Titanic
Steinwolke|833 Katharine, Katharine
Relax|823 Weil i di mog
Andreas Dorau|813 Fred vom Jupiter
Rheingold|823 3klangsdimensionen|803 Fluss
Ixi|833 Der Knutschfleck
EAV|851 Ba-Ba-Banküberfall|881 Küss die Hand, schöne Frau|872 An der Copacabana|903 Samurai|832 Alpen-Rap|863 Fata Morgana|873 Märchenprinz
Klaus Lage|842 1000 und 1 Nacht (Zoom!)|853 Monopoli
Münchener Freiheit|872 Tausendmal Du|862 Ohne dich|843 Oh Baby|903 Verlieben Verlieren|883 Bis wir uns wiederseh'n
Fehlfarben|803 Ein Jahr (Es geht voran)
DAF|813 Der Mussolini
Grauzone|813 Eisbär
Palais Schaumburg|813 Wir bauen eine neue Stadt
Nina Hagen|783 TV-Glotzer
Foyer des Arts|823 Wissenswertes über Erlangen
Der Plan|803 Da vorne steht 'ne Ampel
Kiz|823 Die Sennerin vom Königsee
Zaza|822 Zauberstab
Purple Schulz|842 Sehnsucht|853 Verliebte Jungs|903 Du hast mir gerade noch gefehlt
Die Toten Hosen|833 Eisgekühlter Bommerlunder|881 Hier kommt Alex|961 Zehn kleine Jägermeister|121 Tage wie diese|932 Alles aus Liebe|962 Bonnie & Clyde|962 Paradies|042 Freunde|083 Strom|123 Altes Fieber|863 Das Wort zum Sonntag|933 Sascha... ein aufrechter Deutscher|993 Schön sein|023 Steh auf, wenn du am Boden bist|023 Nur zu Besuch|182 Unter den Wolken
Die Ärzte|843 Paul|931 Schrei nach Liebe|981 Männer sind Schweine|842 Zu spät|872 Westerland|932 Friedenspanzer|002 Manchmal haben Frauen|032 Unrockbar|072 Junge|033 Deine Schuld|863 Mysteryland|952 Ein Song namens Schunder|953 1/2 Lovesong|983 Goldenes Handwerk|003 Wie es geht|043 Dinge von denen|073 Lasse redn|123 ZeiDverschwÄndung
Kraftwerk|813 Taschenrechner
Herbert Grönemeyer|841 Männer|842 Bochum|842 Flugzeuge im Bauch|881 Was soll das|021 Mensch|071 Stück vom Himmel|923 Luxus|982 Bleibt alles anders|023 Der Weg|843 Mambo|863 Kinder an die Macht|883 Halt mich|933 Chaos|983 Land unter|113 Schiffsverkehr|142 Morgen
Marius Müller-Westernhagen|782 Mit 18|872 Sexy|891 Freiheit|943 Es geht mir gut|783 Willenlos|872 Lass uns leben|893 Johnny Walker|983 Nimm mich mit
Udo Lindenberg|831 Sonderzug nach Pankow|732 Andrea Doria|082 Wozu sind Kriege da|111 Cello|743 Alles klar auf der Andrea Doria|763 Reeperbahn|873 Horizont|162 Durch die schweren Zeiten
BAP|812 Verdamp lang her|822 Kristallnaach|793 Wahnsinn|843 Alexandra
Peter Maffay|792 So bist du|833 Über sieben Brücken musst du gehn
Karat|782 Über sieben Brücken musst du gehn
Puhdys|733 Wenn ein Mensch lebt|792 Alt wie ein Baum
City|772 Am Fenster
Silly|863 Bataillon d'amour
Ich + Ich|072 Vom selben Stern|072 Stark|092 Pflaster|052 Du erinnerst mich an Liebe
Rosenstolz|062 Ich bin ich|061 Liebe ist alles|083 Gib mir Sonne
Xavier Naidoo|052 Dieser Weg|982 Führ mich ans Licht|093 Alles kann besser werden
Die Prinzen|911 Millionär|912 Gabi und Klaus|932 Alles nur geklaut|953 Du musst ein Schwein sein|923 Küssen verboten|913 Mann im Mond
Pur|911 Lena|952 Abenteuerland|913 Funkelperlenaugen|933 Hör gut zu|953 Ich lieb' dich
Echt|993 Du trägst keine Liebe in dir
Laith Al-Deen|003 Bilder von dir
Glashaus|012 Wenn das Liebe ist
2raumwohnung|043 36 Grad
Juli|042 Perfekte Welle|042 Geile Zeit|063 Dieses Leben|103 Elektrisches Gefühl
Silbermond|042 Symphonie|061 Das Beste|092 Irgendwas bleibt|043 Durch die Nacht|092 Ich bereue nichts|153 Leichtes Gepäck
Wir sind Helden|032 Guten Tag|052 Nur ein Wort|052 Von hier an blind|032 Denkmal|052 Gekommen um zu bleiben
Revolverheld|052 Freunde bleiben|131 Ich lass für dich das Licht an|143 Lass uns gehen|063 Mit dir chill'n
Christina Stürmer|052 Nie genug|043 Vorbei|063 Ich lebe
Clueso|082 Keinen Zentimeter|143 Stadtrand|113 Cello
Adel Tawil|132 Lieder
Andreas Bourani|141 Auf uns|112 Nur in meinem Kopf|143 Auf anderen Wegen
Tim Bendzko|111 Nur noch kurz die Welt retten|162 Keine Maschine
Philipp Poisel|103 Wie soll ein Mensch das ertragen
Unheilig|101 Geboren um zu leben|123 So wie du warst
Mark Forster|141 Au revoir|151 Flash mich|161 Chöre|171 Kogong|181 Sowieso|182 Einmal|121 Auf dem Weg
Max Giesinger|161 80 Millionen|161 Wenn sie tanzt|182 Legenden
Sarah Connor|151 Wie schön du bist|152 Das Leben ist schön|192 Vincent
Sportfreunde Stiller|061 '54, '74, '90, 2006|062 Ein Kompliment|132 Applaus, Applaus|043 Ich, Roque|043 Siehst du das genauso
AnnenMayKantereit|163 Pocahontas|143 Barfuß am Klavier
Namika|151 Lieblingsmensch|182 Je ne parle pas français|153 Na-Mi-Ka
Joris|152 Herz über Kopf
Wincent Weiss|161 Musik sein|171 Feuerwerk
Lea|182 Leiser
Johannes Oerding|172 Kreise|193 An guten Tagen
Kerstin Ott|182 Regenbogenfarben
Lotte|182 Auf das, was da noch kommt
Ayliva|231 Wie|232 Sie weiß
Heinz Rudolf Kunze|852 Dein ist mein ganzes Herz
Ulla Meinecke|843 Die Tänzerin
Anne Haigis|823 Freunde
Ina Deter|823 Neue Männer braucht das Land
Stefan Sulke|823 Uschi
Lucilectric|942 Mädchen
Selig|953 Sie hat geschrien|943 Ohne dich|943 Wenn ich wollte
Tic Tac Toe|973 Bitte küss mich nicht
Yvonne Catterfeld|032 Für dich|033 Du hast mein Herz gebrochen
Annett Louisan|042 Das Spiel
Mia.|063 Tanz der Moleküle
Jennifer Rostock|083 Kopf oder Zahl
Luxuslärm|083 1000 km bis zum Meer
Frida Gold|113 Wovon sollen wir träumen
Glasperlenspiel|112 Echt|142 Nie vergessen|152 Geiles Leben
Laing|123 Morgens immer müde
Jupiter Jones|113 ImmerFürImmer|111 Still
Max Raabe|113 Küssen kann man nicht alleine
Philipp Dittberner|152 Wolke 4
Bosse|132 Schönste Zeit
Kettcar|053 Deiche
Tomte|063 Ich sang die ganze Zeit von dir|033 Die Schönheit der Chance
Sophie Hunger|103 Walzer für niemand
Faber|173 So soll es sein
Provinz|213 Neonlicht
Berq|232 Rote Flaggen
Paula Hartmann|223 Nie verliebt
Rammstein|971 Du hast|971 Engel|011 Sonne|012 Ich will|042 Amerika|043 Mein Teil|192 Deutschland|013 Mutter|952 Du riechst so gut|973 Sehnsucht|013 Feuer frei!|043 Ohne dich|053 Benzin
Oomph!|043 Augen auf!|063 Gott ist ein Popstar
In Extremo|033 Küss mich
Subway to Sally|073 Auf Kiel
Element of Crime|013 Delmenhorst
Tocotronic|953 Ich möchte Teil einer Jugendbewegung sein|953 Freiburg|993 Let There Be Rock
Die Sterne|963 Was hat dich bloß so ruiniert
Tokio Hotel|051 Durch den Monsun|052 Schrei|063 Übers Ende der Welt
Killerpilze|063 Richtig Scheiße
Böhse Onkelz|043 Mexico
Kraftklub|123 Kein Liebeslied|121 Ich will nicht nach Berlin|141 Unsere Fans
Feine Sahne Fischfilet|153 Zurück in unserer Stadt
Madsen|053 Die Perfektion|063 Du schreibst Geschichte
Frei.Wild|143 Sieger stehen da auf, wo Verlierer liegen bleiben
Farin Urlaub|013 Sumisu|052 Dusche
Ton Steine Scherben|723 Keine Macht für Niemand
Megaherz|003 Miststück
Eisbrecher|103 Eiszeit
Virginia Jetzt!|043 Ein ganzer Sommer
Blumfeld|943 Verstärker
Turbostaat|073 Vormann Leiss
Broilers|113 Meine Sache
Wanda|143 Bologna|143 Auseinandergehen ist schwer
Bilderbuch|132 Maschin
Seiler und Speer|152 Ham kummst
LaFee|063 Virus
Nevada Tan|073 Revolution
Thees Uhlmann|113 Zum Laichen und Sterben ziehen die Lachse den Fluss hinauf
Sondaschule|153 Amsterdam
#Reggae
Bob Marley & The Wailers|741 No Woman, No Cry|802 Could You Be Loved|771 Three Little Birds|772 Jamming|801 Redemption Song|772 Is This Love|731 I Shot the Sheriff|773 Exodus|842 Buffalo Soldier|731 Get Up, Stand Up|783 Satisfy My Soul|793 So Much Trouble in the World|833 Iron Lion Zion
Desmond Dekker|682 Israelites
Jimmy Cliff|723 The Harder They Come|932 I Can See Clearly Now
Johnny Nash|722 I Can See Clearly Now
Peter Tosh|763 Legalize It|783 (You Gotta Walk) Don't Look Back
Eddy Grant|822 I Don't Wanna Dance|832 Electric Avenue|882 Gimme Hope Jo'anna|793 Walking on Sunshine
UB40|831 Red Red Wine|931 (I Can't Help) Falling in Love with You|852 I Got You Babe|903 Kingston Town|803 Food for Thought|813 One in Ten|883 Where Did I Go Wrong
Musical Youth|822 Pass the Dutchie
Inner Circle|931 Sweat (A La La La La Long)|933 Bad Boys
Aswad|883 Don't Turn Around
Maxi Priest|903 Close to You
Chaka Demus & Pliers|933 Tease Me
Shaggy|931 Oh Carolina|001 It Wasn't Me|001 Angel|951 Boombastic
Big Mountain|942 Baby, I Love Your Way
Sean Paul|032 Get Busy|052 Temperature
Gentleman|043 Superior|103 To the Top|023 Leave Us Alone|073 Different Places
Culcha Candela|072 Hamma!|093 Monsta
Magic!|141 Rude
Matisyahu|083 One Day
Dave & Ansil Collins|713 Double Barrel
Bob & Marcia|703 Young, Gifted and Black
The Maytals|693 54-46 Was My Number
Toots & the Maytals|703 Monkey Man|733 Pressure Drop
Ken Boothe|743 Everything I Own
John Holt|733 Help Me Make It Through the Night
Susan Cadogan|753 Hurt So Good
Dennis Brown|793 Money in My Pocket
Janet Kay|793 Silly Games
Third World|783 Now That We Found Love
The Specials|793 A Message to You Rudy|813 Ghost Town
Madness|791 One Step Beyond|822 Our House|813 It Must Be Love
The Selecter|793 On My Radio
The Beat|803 Mirror in the Bathroom
Bad Manners|803 Lip Up Fatty
The Police|803 So Lonely
Black Uhuru|803 Sinsemilla
Sugar Minott|813 Good Thing Going
Boris Gardiner|863 I Want to Wake Up with You
Shabba Ranks|912 Mr. Loverman
Snow|922 Informer
Ini Kamoze|942 Here Comes the Hotstepper
Buju Banton|953 Wanna Be Loved
Beenie Man|982 Who Am I
Wayne Wonder|033 No Letting Go
Kevin Lyttle|033 Turn Me On
Damian Marley|053 Welcome to Jamrock
Seeed|012 New Dubby Conquerors|053 Ding
Nosliw|043 Nur dabei
Mono & Nikitaman|083 Lieber lauter
Alborosie|083 Kingston Town
Protoje|153 Who Knows
Chronixx|143 Here Comes Trouble
Koffee|192 Toast
#Country
Johnny Cash|631 Ring of Fire|562 I Walk the Line|693 A Boy Named Sue|033 Hurt|683 Folsom Prison Blues|703 Sunday Morning Coming Down|693 Jackson|593 Don't Take Your Guns to Town
Dolly Parton|732 Jolene|801 9 to 5|743 I Will Always Love You|773 Here You Come Again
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
The Chicks|993 Goodbye Earl|983 Wide Open Spaces
Rascal Flatts|063 Life Is a Highway
Carrie Underwood|063 Before He Cheats
Lady A|093 Need You Now
Luke Combs|232 Fast Car
Morgan Wallen|233 Last Night
Zach Bryan|223 Something in the Orange
Darius Rucker|133 Wagon Wheel
Shaboozey|241 A Bar Song (Tipsy)
Truck Stop|803 Take It Easy, altes Haus|783 Der wilde, wilde Westen
The BossHoss|053 Hey Ya
Gunter Gabriel|743 Hey Boss, ich brauch' mehr Geld
Patsy Cline|612 Crazy|573 Walkin' After Midnight
Marty Robbins|603 El Paso|593 Big Iron
Bobby Bare|633 500 Miles Away from Home
Roger Miller|653 King of the Road
Bobbie Gentry|673 Ode to Billie Joe
Merle Haggard|693 Okie from Muskogee
Loretta Lynn|703 Coal Miner's Daughter
Charley Pride|713 Kiss an Angel Good Mornin'
Waylon Jennings|773 Luckenbach, Texas
Crystal Gayle|772 Don't It Make My Brown Eyes Blue
Charlie Daniels Band|793 The Devil Went Down to Georgia
George Jones|803 He Stopped Loving Her Today
Eddie Rabbitt|803 I Love a Rainy Night
Juice Newton|813 Angel of the Morning
Alabama|823 Mountain Music
Randy Travis|873 Forever and Ever, Amen
Garth Brooks|903 Friends in Low Places|903 The Thunder Rolls
Alan Jackson|933 Chattahoochee
Tim McGraw|043 Live Like You Were Dying
Brooks & Dunn|913 Boot Scootin' Boogie
Toby Keith|933 Should've Been a Cowboy
Alison Krauss|953 When You Say Nothing at All
Keith Urban|053 Somebody Like You
Brad Paisley|073 Online
Taylor Swift|061 Teardrops on My Guitar|083 You Belong with Me
Zac Brown Band|083 Chicken Fried
Little Big Town|143 Girl Crush
Sam Hunt|173 Body Like a Back Road
Chris Stapleton|152 Tennessee Whiskey
Kane Brown|183 Heaven
Kacey Musgraves|183 Slow Burn
Maren Morris|163 My Church
Old Dominion|183 Written in the Sand
Jelly Roll|233 Need a Favor
Hank Williams|523 Jambalaya|533 Your Cheatin' Heart
Tennessee Ernie Ford|552 Sixteen Tons
Johnny Horton|593 The Battle of New Orleans
Jim Reeves|593 He'll Have to Go
#Latin
Santana|991 Smooth|992 Maria Maria|702 Oye como va|712 Samba pa ti|773 She's Not There
Ritchie Valens|582 La Bamba
Los Lobos|871 La Bamba
Gipsy Kings|872 Bamboléo|883 Volare|873 Djobi Djoba
Lou Bega|992 I Got a Girl
Ricky Martin|991 Livin' la vida loca|981 The Cup of Life|952 Maria
Enrique Iglesias|991 Bailamos|011 Hero|141 Bailando
Gloria Estefan|853 Conga
Jennifer Lopez|991 If You Had My Love|111 On the Floor|002 Let's Get Loud
Daddy Yankee|042 Gasolina|192 Con calma
Don Omar|103 Danza Kuduro
Juanes|043 La camisa negra|023 A Dios le pido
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
Trini Lopez|633 If I Had a Hammer
Astrud Gilberto|642 The Girl from Ipanema
José Feliciano|682 Light My Fire|702 Feliz Navidad
Julio Iglesias|813 Begin the Beguine
Miami Sound Machine|843 Dr. Beat|873 Rhythm Is Gonna Get You
Eros Ramazzotti|863 Adesso tu
Jarabe de Palo|973 La flaca
Manu Chao|013 Me gustas tú|983 Clandestino
Elvis Crespo|983 Suavemente
Marc Anthony|993 I Need to Know|133 Vivir mi vida
Shakira|983 Ciega, sordomuda|172 Chantaje
Thalía|023 No me enseñaste
Belle Perez|063 El mundo bailando
Wisin & Yandel|092 Abusadora
Pitbull|092 I Know You Want Me|112 Give Me Everything
Prince Royce|103 Corazón sin cara
Romeo Santos|143 Propuesta indecente
Gente de Zona|153 La gozadera
Carlos Vives|163 La bicicleta
Nicky Jam|152 El perdón
Maluma|162 Felices los 4
Ozuna|183 Taki Taki
Becky G|172 Mayores|182 Sin pijama
Farruko|212 Pepas
Sebastián Yatra|213 Tacones rojos
Manuel Turizo|222 La bachata
Rauw Alejandro|212 Todo de ti
Shakira & Bizarrap|232 Bzrp Music Sessions, Vol. 53
Peso Pluma|233 Ella baila sola
Feid|233 Luna
Pérez Prado|552 Cherry Pink and Apple Blossom White|583 Patricia|503 Mambo No. 5
Tito Puente|633 Oye como va
Celia Cruz|983 La vida es un carnaval
The Champs|582 Tequila
#Französisch
Édith Piaf|601 Non, je ne regrette rien|461 La vie en rose|502 Hymne à l'amour|582 Milord|512 Padam, padam
Charles Aznavour|652 La bohème|643 For Me Formidable|722 Comme ils disent|603 Tu te laisses aller
Jacques Brel|592 Ne me quitte pas|623 Le plat pays|643 Amsterdam
Françoise Hardy|622 Tous les garçons et les filles|683 Comment te dire adieu
France Gall|652 Poupée de cire, poupée de son|872 Ella, elle l'a|873 Babacar
Serge Gainsbourg & Jane Birkin|691 Je t'aime... moi non plus
Jacques Dutronc|683 Il est cinq heures, Paris s'éveille
Michel Polnareff|663 La poupée qui fait non
Claude François|773 Alexandrie Alexandra|783 Magnolias for Ever|673 Comme d'habitude
Joe Dassin|751 L'été indien|691 Les Champs-Élysées|763 Et si tu n'existais pas|753 Salut
Michel Sardou|813 Les lacs du Connemara|733 La maladie d'amour
Dalida|732 Paroles, paroles|793 Laissez-moi danser|672 Bambino
Mireille Mathieu|663 Mon crédo
Sylvie Vartan|643 La plus belle pour aller danser
Johnny Hallyday|853 Quelque chose de Tennessee|613 Retiens la nuit
Plastic Bertrand|772 Ça plane pour moi
Indochine|823 L'aventurier|853 3e sexe|023 J'ai demandé à la lune
Gold|843 Plus près des étoiles
Jeanne Mas|843 Toute première fois
Desireless|871 Voyage, voyage
Vanessa Paradis|872 Joe le taxi|003 Commando
Mylène Farmer|861 Libertine|872 Sans contrefaçon|911 Désenchantée|993 L'âme-stram-gram
Jean-Jacques Goldman|853 Je te donne|813 Quand la musique est bonne
Étienne Daho|863 Week-end à Rome
Niagara|903 J'ai vu
Patricia Kaas|873 Mademoiselle chante le blues
Liane Foly|903 Au fur et à mesure
MC Solaar|913 Caroline
Céline Dion|952 Pour que tu m'aimes encore|953 Je sais pas
Khaled|962 Aïcha|921 Didi
Tonton David|943 Chacun sa route
Alliance Ethnik|953 Respect
Ophélie Winter|963 Dieu m'a donné la foi
Lara Fabian|962 Je t'aime
Notre Dame de Paris|982 Belle
Manau|983 La tribu de Dana
Yannick|003 Ces soirées-là
Alizée|001 Moi... Lolita|012 J'en ai marre
Carla Bruni|022 Quelqu'un m'a dit
Kyo|033 Dernière danse
Corneille|033 Parce qu'on vient de loin
Superbus|063 Butterfly
Christophe Maé|072 On s'attache
Zaz|101 Je veux
Zaho|083 C'est chelou
Stromae|091 Alors on danse|131 Papaoutai|132 Formidable|223 Santé|222 L'enfer
Maître Gims|132 Bella|152 Est-ce que tu m'aimes ?|133 J'me tire
Indila|131 Dernière danse|143 Tourner dans le vide
Christine and the Queens|142 Christine
Louane|152 Avenir|153 Jour 1
Kendji Girac|143 Andalouse|142 Color Gitano
Black M|143 Sur ma route
Kids United|153 On écrit sur les murs
Amir|162 J'ai cherché
Julien Doré|163 Le lac
Vianney|163 Je m'en vais
Aya Nakamura|181 Djadja|193 Pookie
Angèle|182 Tout oublier|183 Balance ton quoi
Clara Luciani|183 La grenade
Gims|182 La même
Tal|123 Le sens de la vie
Keen'V|143 Saltimbanque
Pomme|203 Anxiété
Barbara Pravi|212 Voilà
Juliette Armanet|213 Le dernier jour du disco
Zaho de Sagazan|233 La symphonie des éclairs
Pierre de Maere|223 Un jour je marierai un ange
Slimane|243 Mon amour
Cœur de Pirate|083 Comme des enfants
-M-|033 La bonne étoile
Noir Désir|012 Le vent nous portera
Téléphone|843 Un autre monde|803 La bombe humaine
Trust|803 Antisocial
Louise Attaque|973 J't'emmène au vent
Charles Trenet|462 La mer
Yves Montand|503 Les feuilles mortes
Gilbert Bécaud|613 Et maintenant
#Italienisch
Domenico Modugno|581 Nel blu dipinto di blu (Volare)|592 Piove (Ciao ciao bambina)
Adriano Celentano|682 Azzurro|723 Prisencolinensinainciusol|621 Stai lontana da me|663 Il ragazzo della via Gluck
Rocco Granata|591 Marina
Gianni Morandi|663 C'era un ragazzo
Gigliola Cinquetti|642 Non ho l'età
Mina|603 Tintarella di luna|722 Parole parole
Patty Pravo|683 La bambola
Bobby Solo|643 Una lacrima sul viso
Lucio Battisti|723 Il mio canto libero
Umberto Tozzi|771 Ti amo|791 Gloria|873 Gente di mare
Ricchi e Poveri|812 Sarà perché ti amo|822 Mamma Maria|852 Se m'innamoro
Toto Cutugno|831 L'italiano|903 Insieme: 1992
Al Bano & Romina Power|821 Felicità|842 Ci sarà|762 Noi lo rivivremmo di nuovo|872 Sempre sempre
Angelo Branduardi|763 Alla fiera dell'est
Pupo|802 Su di noi|813 Gelato al cioccolato
Antonello Venditti|793 Sotto il segno dei pesci
Alan Sorrenti|773 Figli delle stelle
Raffaella Carrà|782 Tanti auguri|762 A far l'amore comincia tu
Drupi|733 Vado via
Gianna Nannini|842 Fotoromanza|862 Bello e impossibile|903 Un'estate italiana|881 I maschi
Matia Bazar|852 Ti sento|803 Vacanze romane
Eros Ramazzotti|862 Adesso tu|871 Se bastasse una canzone|902 Cose della vita|963 Più bella cosa|971 Più che puoi
Eros Ramazzotti & Tina Turner|972 Cose della vita
Eros Ramazzotti & Cher|002 Più che puoi
Zucchero|872 Senza una donna|892 Diamante|953 Così celeste|012 Baila
Lucio Dalla|862 Caruso|773 Com'è profondo il mare
Vasco Rossi|833 Vita spericolata|963 Sally
Claudio Baglioni|723 Questo piccolo grande amore
Jovanotti|972 Bella|993 Per te|943 Serenata rap|052 Mi fido di te
883|923 Hanno ucciso l'uomo ragno
Andrea Bocelli|951 Con te partirò
Laura Pausini|932 La solitudine|942 Strani amori|963 Incancellabile|002 Tra te e il mare
Nek|972 Laura non c'è
Giorgia|013 Di sole e d'azzurro
Elisa|013 Luce
Tiziano Ferro|012 Perdono|023 Rosso relativo|082 Alla mia età
Gianluca Grignani|953 Destinazione paradiso
Alexia|033 Per dire di no
Negramaro|053 Estate
Biagio Antonacci|043 Convivendo
Modà|113 Arriverà
Il Volo|152 Grande amore
Alessandra Amoroso|093 Stupida
Marco Mengoni|132 L'essenziale|232 Due vite
Francesco Gabbani|172 Occidentali's Karma
Ermal Meta & Fabrizio Moro|183 Non mi avete fatto niente
Ghali|183 Cara Italia
Thegiornalisti|183 Felicità puttana
Takagi & Ketra|193 Amore e capoeira
Mahmood|192 Soldi
Mahmood & Blanco|222 Brividi
Måneskin|211 Zitti e buoni|183 Torna a casa
Elodie|232 Due
Annalisa|233 Mon amour
Mr. Rain|233 Supereroi
Blanco|213 Notti in bianco
Angelina Mango|242 La noia
Lazza|233 Cenere
Pinguini Tattici Nucleari|203 Ringo Starr
Tananai|233 Tango
Rocco Hunt|213 Un bacio all'improvviso
Renato Carosone|562 Tu vuò fà l'americano|582 Torero
Fred Buscaglione|573 Eri piccola così
#Spanisch
Massiel|682 La, la, la
Los del Río|931 Macarena
Julio Iglesias|723 Un canto a Galicia|753 Manuela|783 Soy un truhán, soy un señor|813 Hey
Jeanette|743 Porque te vas
Mocedades|732 Eres tú
Camilo Sesto|783 Vivir así es morir de amor
Miguel Bosé|803 Don Diablo|943 Si tú no vuelves
Baccara|773 Cara mía
Mecano|883 Hijo de la luna|823 Me colé en una fiesta
Alaska y Dinarama|863 A quién le importa
Radio Futura|873 La negra flor
Héroes del Silencio|903 Entre dos tierras
Duncan Dhu|873 En algún lugar
Hombres G|853 Devuélveme a mi chica
Gipsy Kings|872 Bamboléo|873 Djobi Djoba
Ketama|953 No estamos locos
Alejandro Sanz|972 Corazón partío
Enrique Iglesias|953 Experiencia religiosa|141 Bailando
Luis Miguel|903 La incondicional
Maná|923 Oye mi amor|973 En el muelle de San Blas|023 Labios compartidos
Soda Stereo|903 De música ligera
Juan Luis Guerra|903 Burbujas de amor
La Oreja de Van Gogh|003 La playa|033 Rosas
Amaral|023 Sin ti no soy nada
El Canto del Loco|053 Zapatillas
Estopa|993 La raja de tu falda
David Bisbal|022 Ave María|063 Bulería
Chenoa|023 Cuando tú vas
Las Ketchup|022 Aserejé
Juanes|052 La camisa negra|083 Me enamora
Julieta Venegas|063 Me voy
Shakira|983 Ciega, sordomuda|052 La tortura|962 Estoy aquí|982 Ojos así
Paulina Rubio|043 Te quise tanto
Reik|163 Ya me enteré
Jesse & Joy|123 ¡Corre!
Pablo Alborán|113 Solamente tú
Melendi|143 Tocado y hundido
Álvaro Soler|152 El mismo sol|161 Sofia|182 La cintura
Luis Fonsi|171 Despacito
Manu Chao|013 Me gustas tú|983 Clandestino
Rosalía|182 Malamente|223 Despechá
C. Tangana|213 Tú me dejaste de querer
Chanel|222 SloMo
Aitana|183 Teléfono
Lola Índigo|183 Ya no quiero ná
Quevedo|222 Quédate
Ana Mena|213 A un paso de la luna
Morat|163 Cómo te atreves
Ozuna|183 Taki Taki
Ricky Martin|982 La copa de la vida|952 María
Nena Daconte|063 En qué estrella estará
Fito & Fitipaldis|063 Por la boca vive el pez
#Niederländisch
Froukje|202 Ik wil dansen|203 Groter dan ik|213 Onbezonnen|213 Een teken
Froukje & S10|223 Nooit meer spijt|242 Ik haat hem voor jou|252 Hart in brand
Wim Sonneveld|743 Het dorp
Boudewijn de Groot|673 Het land van Maas en Waal|733 Jimmy
Ramses Shaffy|713 We zullen doorgaan
Rob de Nijs|773 Het werd zomer|963 Banger hart
BZN|773 Mon amour
André Hazes|812 Een beetje verliefd|802 Eenzame kerst|823 Zij gelooft in mij|992 Bloed, zweet en tranen
Doe Maar|821 32 jaar (Sinds een dag of 2)|822 Is dit alles|833 Pa|823 Doris Day
Het Goede Doel|823 België (is er leven op Pluto?)|823 Vriendschap
Toontje Lager|833 Stiekem gedanst
Frank Boeijen Groep|843 Zwart wit
Klein Orkest|843 Over de muur
De Dijk|873 Ik kan het niet alleen
Danny de Munk|842 Ik voel me zo verdomd alleen
Benny Neyman|853 Waarom fluister ik je naam nog
VOF de Kunst|832 Suzanne
Clouseau|903 Daar gaat ze|912 Louise|892 Anne
Gordon|913 Kon ik maar even bij je zijn
Paul de Leeuw|913 Ik wil niet dat je liegt
Marco Borsato|942 Dromen zijn bedrog|982 De bestemming|962 Ik leef niet meer voor jou|042 Afscheid nemen bestaat niet|082 Dochters|082 Wit licht
Guus Meeuwis|951 Het is een nacht|002 Brabant|073 Geef mij je angst
BLØF|982 Liefs uit Londen|013 Holiday in Spain
Acda en de Munnik|983 Het regent zonnestralen
Frans Bauer|033 Heb je even voor mij
Jan Smit|052 Als de nacht verdwijnt
Ali B|043 Leipe mocro flavour
Lange Frans & Baas B|052 Het land van
Nick & Simon|073 Kijk omhoog|093 Rosanne
K3|992 Heyah Mama|003 Toveren
Gers Pardoel|112 Ik neem je mee
Kraantje Pappie|143 Waar is Kraan
Snelle|192 Reunie|192 Scars
Davina Michelle|193 Duurt te lang
Suzan & Freek|182 Als het avond is
Lil' Kleine & Ronnie Flex|152 Drank & drugs
Broederliefde|163 Alaka
Kinderen voor Kinderen|803 Ik heb zo waanzinnig gedroomd
Guus Meeuwis & Vagant|963 Per spoor
Danny Vera|192 Roller Coaster
Maan|213 Ze huilt maar ze lacht
Goldband|213 Noodgeval
S10|222 De diepte
Flemming|222 Amsterdam
Joost|241 Europapa
Antoon|222 Vluchtstrook
André van Duin|813 Pizzalied
#Filmmusik
Judy Garland|392 Over the Rainbow
Doris Day|562 Que sera, sera
Audrey Hepburn|612 Moon River
Shirley Bassey|642 Goldfinger|712 Diamonds Are Forever|793 Moonraker
John Barry|623 James Bond Theme
Ennio Morricone|662 The Good, the Bad and the Ugly|682 Man with a Harmonica|813 Chi Mai
Simon & Garfunkel|681 Mrs. Robinson
B. J. Thomas|692 Raindrops Keep Fallin' on My Head
Isaac Hayes|712 Theme from Shaft
Paul McCartney & Wings|732 Live and Let Die
Barbra Streisand|732 The Way We Were|763 Evergreen
John Williams|751 Theme from Jaws|771 Star Wars (Main Title)|801 The Imperial March|811 Raiders March|822 Flying Theme (E.T.)|931 Theme from Jurassic Park|932 Schindler's List|011 Hedwig's Theme|903 Somewhere in My Memory
Bill Conti|761 Gonna Fly Now
Carly Simon|772 Nobody Does It Better
John Travolta & Olivia Newton-John|781 You're the One That I Want|781 Summer Nights
Frankie Valli|782 Grease
Bee Gees|771 Stayin' Alive
Yvonne Elliman|772 If I Can't Have You
Irene Cara|802 Fame|831 Flashdance... What a Feeling
Michael Sembello|832 Maniac
Kenny Loggins|841 Footloose|862 Danger Zone
Deniece Williams|843 Let's Hear It for the Boy
Ray Parker Jr.|841 Ghostbusters
Vangelis|811 Chariots of Fire|923 Conquest of Paradise
Survivor|821 Eye of the Tiger|853 Burning Heart
Joe Cocker & Jennifer Warnes|822 Up Where We Belong
Phil Collins|842 Against All Odds|991 You'll Be in My Heart
Harold Faltermeyer|851 Axel F
Glenn Frey|843 The Heat Is On
Huey Lewis and the News|851 The Power of Love
Simple Minds|851 Don't You (Forget About Me)
Tina Turner|851 We Don't Need Another Hero|952 GoldenEye
Duran Duran|852 A View to a Kill
a-ha|872 The Living Daylights
Berlin|861 Take My Breath Away
Ben E. King|612 Stand by Me
Limahl|842 The NeverEnding Story
Klaus Doldinger|812 Das Boot
Bill Medley & Jennifer Warnes|871 (I've Had) The Time of My Life
Patrick Swayze|872 She's Like the Wind
Starship|872 Nothing's Gonna Stop Us Now
Los Lobos|871 La Bamba
The Beach Boys|881 Kokomo
Bobby McFerrin|882 Don't Worry, Be Happy
Bette Midler|892 Wind Beneath My Wings
Gladys Knight|893 Licence to Kill
Alan Silvestri|853 Back to the Future Overture|943 Forrest Gump Suite
Roy Orbison|641 Oh, Pretty Woman
Roxette|901 It Must Have Been Love
The Righteous Brothers|652 Unchained Melody
Bryan Adams|911 (Everything I Do) I Do It for You
Bryan Adams, Rod Stewart & Sting|932 All for Love
Guns N' Roses|912 You Could Be Mine
Whitney Houston|921 I Will Always Love You|922 I Have Nothing
Peabo Bryson & Céline Dion|922 Beauty and the Beast
Peabo Bryson & Regina Belle|932 A Whole New World
Hans Zimmer|943 This Land|002 Now We Are Free|103 Time|142 Cornfield Chase
Elton John|941 Can You Feel the Love Tonight|942 Circle of Life
Urge Overkill|923 Girl, You'll Be a Woman Soon
Dick Dale|622 Misirlou
Wet Wet Wet|941 Love Is All Around
Coolio|951 Gangsta's Paradise
Seal|951 Kiss from a Rose
U2|952 Hold Me, Thrill Me, Kiss Me, Kill Me
Randy Newman|952 You've Got a Friend in Me|103 We Belong Together
Vanessa Williams|952 Colors of the Wind
Madonna|962 You Must Love Me|992 Beautiful Stranger|022 Die Another Day
Adam Clayton & Larry Mullen|962 Theme from Mission: Impossible
Céline Dion|971 My Heart Will Go On
James Horner|972 Hymn to the Sea
Will Smith|971 Men in Black
The Cardigans|962 Lovefool
Aerosmith|981 I Don't Want to Miss a Thing
Goo Goo Dolls|982 Iris
Sarah McLachlan|983 When She Loved Me
Yann Tiersen|012 Comptine d'un autre été|013 La valse d'Amélie
Howard Shore|012 Concerning Hobbits
Enya|012 May It Be
Annie Lennox|033 Into the West
Smash Mouth|991 All Star
John Cale|913 Hallelujah
Eminem|021 Lose Yourself
Chad Kroeger & Josey Scott|022 Hero
Klaus Badelt|032 He's a Pirate
Counting Crows|042 Accidentally in Love
Chris Cornell|063 You Know My Name
Jennifer Hudson|063 And I Am Telling You
Alicia Keys & Jack White|083 Another Way to Die
A. R. Rahman|083 Jai Ho
Paramore|082 Decode
Wiz Khalifa|151 See You Again
Adele|121 Skyfall
Lana Del Rey|132 Young and Beautiful
Idina Menzel|131 Let It Go
Pharrell Williams|131 Happy
Taylor Swift|123 Safe & Sound
Tegan and Sara|142 Everything Is Awesome
Sam Smith|152 Writing's on the Wall
Ellie Goulding|151 Love Me like You Do
The Weeknd|152 Earned It
Justin Timberlake|161 Can't Stop the Feeling!
Ryan Gosling & Emma Stone|162 City of Stars
Auli'i Cravalho|162 How Far I'll Go
Lady Gaga & Bradley Cooper|181 Shallow
Kendrick Lamar & SZA|182 All the Stars
Post Malone & Swae Lee|181 Sunflower
Hugh Jackman|172 The Greatest Show
Keala Settle|172 This Is Me
Billie Eilish|202 No Time to Die|231 What Was I Made For?
Ludwig Göransson|202 The Mandalorian
Carolina Gaitán|221 We Don't Talk About Bruno
Lady Gaga|222 Hold My Hand
Ryan Gosling|232 I'm Just Ken
Dua Lipa|231 Dance the Night
Martin Böttcher|633 Old Shatterhand-Melodie
Henry Mancini|633 The Pink Panther Theme
Maurice Jarre|653 Lara's Theme
Francis Lai|703 Theme from Love Story
Nino Rota|722 Love Theme from The Godfather
Scott Joplin|742 The Entertainer
Lalo Schifrin|673 Theme from Mission: Impossible
Mike Oldfield|732 Tubular Bells
Angelo Badalamenti|903 Twin Peaks Theme
Gene Kelly|522 Singin' in the Rain
Marilyn Monroe|532 Diamonds Are a Girl's Best Friend|593 I Wanna Be Loved by You
Anton Karas|492 The Third Man Theme
Tex Ritter|523 High Noon
Bill Haley & His Comets|541 Rock Around the Clock
Elvis Presley|571 Jailhouse Rock
Elmer Bernstein|602 The Magnificent Seven
`;
// Filmmusik: Interpret|Titel|Film
const FILMS=`
Gene Kelly|Singin' in the Rain|Du sollst mein Glücksstern sein
Marilyn Monroe|Diamonds Are a Girl's Best Friend|Blondinen bevorzugt
Marilyn Monroe|I Wanna Be Loved by You|Manche mögen's heiß
Anton Karas|The Third Man Theme|Der dritte Mann
Tex Ritter|High Noon|Zwölf Uhr mittags
Bill Haley & His Comets|Rock Around the Clock|Die Saat der Gewalt
Elvis Presley|Jailhouse Rock|Jailhouse Rock
Elmer Bernstein|The Magnificent Seven|Die glorreichen Sieben
Judy Garland|Over the Rainbow|Der Zauberer von Oz
Doris Day|Que sera, sera|Der Mann, der zu viel wusste
Audrey Hepburn|Moon River|Frühstück bei Tiffany
Shirley Bassey|Goldfinger|James Bond: Goldfinger
Shirley Bassey|Diamonds Are Forever|James Bond: Diamantenfieber
Shirley Bassey|Moonraker|James Bond: Moonraker
John Barry|James Bond Theme|James Bond jagt Dr. No
Ennio Morricone|The Good, the Bad and the Ugly|Zwei glorreiche Halunken
Ennio Morricone|Man with a Harmonica|Spiel mir das Lied vom Tod
Ennio Morricone|Chi Mai|Der Profi
Simon & Garfunkel|Mrs. Robinson|Die Reifeprüfung
B. J. Thomas|Raindrops Keep Fallin' on My Head|Butch Cassidy und Sundance Kid
Isaac Hayes|Theme from Shaft|Shaft
Paul McCartney & Wings|Live and Let Die|James Bond: Leben und sterben lassen
Barbra Streisand|The Way We Were|So wie wir waren
Barbra Streisand|Evergreen|A Star Is Born (1976)
John Williams|Theme from Jaws|Der weiße Hai
John Williams|Star Wars (Main Title)|Krieg der Sterne
John Williams|The Imperial March|Das Imperium schlägt zurück
John Williams|Raiders March|Jäger des verlorenen Schatzes
John Williams|Flying Theme (E.T.)|E.T. – Der Außerirdische
John Williams|Theme from Jurassic Park|Jurassic Park
John Williams|Schindler's List|Schindlers Liste
John Williams|Hedwig's Theme|Harry Potter und der Stein der Weisen
John Williams|Somewhere in My Memory|Kevin – Allein zu Haus
Bill Conti|Gonna Fly Now|Rocky
Carly Simon|Nobody Does It Better|James Bond: Der Spion, der mich liebte
John Travolta & Olivia Newton-John|You're the One That I Want|Grease
John Travolta & Olivia Newton-John|Summer Nights|Grease
Frankie Valli|Grease|Grease
Bee Gees|Stayin' Alive|Saturday Night Fever
Yvonne Elliman|If I Can't Have You|Saturday Night Fever
Irene Cara|Fame|Fame
Irene Cara|Flashdance... What a Feeling|Flashdance
Michael Sembello|Maniac|Flashdance
Kenny Loggins|Footloose|Footloose
Kenny Loggins|Danger Zone|Top Gun
Deniece Williams|Let's Hear It for the Boy|Footloose
Ray Parker Jr.|Ghostbusters|Ghostbusters
Vangelis|Chariots of Fire|Die Stunde des Siegers
Vangelis|Conquest of Paradise|1492 – Die Eroberung des Paradieses
Survivor|Eye of the Tiger|Rocky III
Survivor|Burning Heart|Rocky IV
Joe Cocker & Jennifer Warnes|Up Where We Belong|Ein Offizier und Gentleman
Phil Collins|Against All Odds|Gegen jede Chance
Phil Collins|You'll Be in My Heart|Tarzan
Harold Faltermeyer|Axel F|Beverly Hills Cop
Glenn Frey|The Heat Is On|Beverly Hills Cop
Huey Lewis and the News|The Power of Love|Zurück in die Zukunft
Alan Silvestri|Back to the Future Overture|Zurück in die Zukunft
Simple Minds|Don't You (Forget About Me)|Breakfast Club
Tina Turner|We Don't Need Another Hero|Mad Max – Jenseits der Donnerkuppel
Tina Turner|GoldenEye|James Bond: GoldenEye
Duran Duran|A View to a Kill|James Bond: Im Angesicht des Todes
a-ha|The Living Daylights|James Bond: Der Hauch des Todes
Berlin|Take My Breath Away|Top Gun
Ben E. King|Stand by Me|Stand by Me
Limahl|The NeverEnding Story|Die unendliche Geschichte
Klaus Doldinger|Das Boot|Das Boot
Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life|Dirty Dancing
Patrick Swayze|She's Like the Wind|Dirty Dancing
Starship|Nothing's Gonna Stop Us Now|Mannequin
Los Lobos|La Bamba|La Bamba
The Beach Boys|Kokomo|Cocktail
Bobby McFerrin|Don't Worry, Be Happy|Cocktail
Bette Midler|Wind Beneath My Wings|Freundinnen
Gladys Knight|Licence to Kill|James Bond: Lizenz zum Töten
Alan Silvestri|Forrest Gump Suite|Forrest Gump
Roy Orbison|Oh, Pretty Woman|Pretty Woman
Roxette|It Must Have Been Love|Pretty Woman
The Righteous Brothers|Unchained Melody|Ghost – Nachricht von Sam
Bryan Adams|(Everything I Do) I Do It for You|Robin Hood – König der Diebe
Bryan Adams, Rod Stewart & Sting|All for Love|Die drei Musketiere
Guns N' Roses|You Could Be Mine|Terminator 2
Whitney Houston|I Will Always Love You|Bodyguard
Whitney Houston|I Have Nothing|Bodyguard
Peabo Bryson & Céline Dion|Beauty and the Beast|Die Schöne und das Biest
Peabo Bryson & Regina Belle|A Whole New World|Aladdin
Hans Zimmer|This Land|Der König der Löwen
Hans Zimmer|Now We Are Free|Gladiator
Hans Zimmer|Time|Inception
Hans Zimmer|Cornfield Chase|Interstellar
Klaus Badelt|He's a Pirate|Fluch der Karibik
Elton John|Can You Feel the Love Tonight|Der König der Löwen
Elton John|Circle of Life|Der König der Löwen
Urge Overkill|Girl, You'll Be a Woman Soon|Pulp Fiction
Dick Dale|Misirlou|Pulp Fiction
Wet Wet Wet|Love Is All Around|Vier Hochzeiten und ein Todesfall
Coolio|Gangsta's Paradise|Dangerous Minds
Seal|Kiss from a Rose|Batman Forever
U2|Hold Me, Thrill Me, Kiss Me, Kill Me|Batman Forever
Randy Newman|You've Got a Friend in Me|Toy Story
Randy Newman|We Belong Together|Toy Story 3
Vanessa Williams|Colors of the Wind|Pocahontas
Madonna|You Must Love Me|Evita
Madonna|Beautiful Stranger|Austin Powers – Spion in geheimer Missionarsstellung
Madonna|Die Another Day|James Bond: Stirb an einem anderen Tag
Adam Clayton & Larry Mullen|Theme from Mission: Impossible|Mission: Impossible
Lalo Schifrin|Theme from Mission: Impossible|Kobra, übernehmen Sie (Serie)
Céline Dion|My Heart Will Go On|Titanic
James Horner|Hymn to the Sea|Titanic
Will Smith|Men in Black|Men in Black
The Cardigans|Lovefool|Romeo + Julia
Aerosmith|I Don't Want to Miss a Thing|Armageddon
Goo Goo Dolls|Iris|Stadt der Engel
Sarah McLachlan|When She Loved Me|Toy Story 2
Yann Tiersen|Comptine d'un autre été|Die fabelhafte Welt der Amélie
Yann Tiersen|La valse d'Amélie|Die fabelhafte Welt der Amélie
Howard Shore|Concerning Hobbits|Der Herr der Ringe: Die Gefährten
Enya|May It Be|Der Herr der Ringe: Die Gefährten
Annie Lennox|Into the West|Der Herr der Ringe: Die Rückkehr des Königs
Smash Mouth|All Star|Shrek
John Cale|Hallelujah|Shrek
Counting Crows|Accidentally in Love|Shrek 2
Eminem|Lose Yourself|8 Mile
Chad Kroeger & Josey Scott|Hero|Spider-Man
Chris Cornell|You Know My Name|James Bond: Casino Royale
Jennifer Hudson|And I Am Telling You|Dreamgirls
Alicia Keys & Jack White|Another Way to Die|James Bond: Ein Quantum Trost
A. R. Rahman|Jai Ho|Slumdog Millionär
Paramore|Decode|Twilight
Wiz Khalifa|See You Again|Fast & Furious 7
Adele|Skyfall|James Bond: Skyfall
Lana Del Rey|Young and Beautiful|Der große Gatsby
Idina Menzel|Let It Go|Die Eiskönigin
Pharrell Williams|Happy|Ich – Einfach unverbesserlich 2
Taylor Swift|Safe & Sound|Die Tribute von Panem
Tegan and Sara|Everything Is Awesome|The Lego Movie
Sam Smith|Writing's on the Wall|James Bond: Spectre
Ellie Goulding|Love Me like You Do|Fifty Shades of Grey
The Weeknd|Earned It|Fifty Shades of Grey
Justin Timberlake|Can't Stop the Feeling!|Trolls
Ryan Gosling & Emma Stone|City of Stars|La La Land
Auli'i Cravalho|How Far I'll Go|Vaiana
Lady Gaga & Bradley Cooper|Shallow|A Star Is Born (2018)
Kendrick Lamar & SZA|All the Stars|Black Panther
Post Malone & Swae Lee|Sunflower|Spider-Man: A New Universe
Hugh Jackman|The Greatest Show|Greatest Showman
Keala Settle|This Is Me|Greatest Showman
Billie Eilish|No Time to Die|James Bond: Keine Zeit zu sterben
Billie Eilish|What Was I Made For?|Barbie
Ludwig Göransson|The Mandalorian|The Mandalorian (Serie)
Carolina Gaitán|We Don't Talk About Bruno|Encanto
Lady Gaga|Hold My Hand|Top Gun: Maverick
Ryan Gosling|I'm Just Ken|Barbie
Dua Lipa|Dance the Night|Barbie
Martin Böttcher|Old Shatterhand-Melodie|Winnetou
Henry Mancini|The Pink Panther Theme|Der rosarote Panther
Maurice Jarre|Lara's Theme|Doktor Schiwago
Francis Lai|Theme from Love Story|Love Story
Nino Rota|Love Theme from The Godfather|Der Pate
Scott Joplin|The Entertainer|Der Clou
Mike Oldfield|Tubular Bells|Der Exorzist
Angelo Badalamenti|Twin Peaks Theme|Twin Peaks (Serie)
`;
