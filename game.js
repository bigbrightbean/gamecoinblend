// =====================================================
// WORD LIST
// Write each word with a SPACE between every SOUND.
//   "b r ai n"  → b · r · ai · n   (ai underlined, one dot)
//   "ch ee k"   → ch · ee · k
//   "c a k _e"  → _e = silent (magic) e: grey, no dot
// Every word has 3–6 sounds (the silent _e does not count as a sound).
// Every sound has 20+ words, all real, blendable words that contain that sound.
// Rewards: a surprise 1–6 per word; words with 5 or 6 sounds = SUPER WORD (7).
// =====================================================
const wordSets = {
  // ---------- CONTROLLED R ----------
  controlled_ar: ["c ar t", "c ar d", "c ar p", "f ar m", "b ar n", "p ar k", "d ar k", "y ar n",
                  "h ar p", "sh ar k", "ch ar t", "ch ar m", "s c ar f", "s t ar t", "s m ar t", "s p ar k",
                  "h ar d", "y ar d", "l ar k", "m ar k", "b ar k", "p ar t", "t ar t", "sh ar p",
                  "h ar m", "m ar sh", "s t ar f i sh", "c ar t oo n", "g ar d e n", "m ar k e t", "c ar p e t", "b ar g ai n",
                  "p ar t n er", "m ar b l e", "g ar l i c", "d ar l i ng", "sh ar p e n", "s t ar t s", "s m ar t er", "h ar d er",
                  "c ar v _e", "f ar m er", "m ar ch", "l ar g _e", "ch ar g _e", "s p ar k s", "c ar t s", "c ar d s"],
  controlled_er: ["f er n", "h er d", "h er b", "t er m", "j er k", "p er ch", "v er b", "p er k",
                  "s t er n", "c l er k", "p er m", "g er m", "n er d", "v er s _e", "n er v _e", "s er v _e",
                  "s w er v _e", "p er t", "b er th", "s i s t er", "t i g er", "l e tt er", "b e tt er", "w i n t er",
                  "d i nn er", "s i l v er", "p e pp er", "b u tt er", "h a mm er", "j e s t er", "f i ng er", "l a dd er",
                  "r i v er", "s p i d er", "n u m b er", "z i pp er", "m o n s t er", "f l ow er", "th u n d er", "w a t er",
                  "p ow d er", "s u mm er", "h er d s", "f er n s", "t er m s", "c l er k s", "v er b s"],
  controlled_ir: ["b ir d", "g ir l", "d ir t", "f ir m", "f ir s t", "sh ir t", "s k ir t", "s t ir",
                  "th ir d", "t w ir l", "s w ir l", "s qu ir t", "b ir ch", "ch ir p", "wh ir l", "b ir th",
                  "th ir s t", "s m ir k", "qu ir k", "sh ir k", "m ir th", "f l ir t", "d ir t y", "th ir t y",
                  "s qu ir m", "b ir d s", "g ir l s", "sh ir t s", "s k ir t s", "s w ir l s", "th ir t ee n", "c ir c l e",
                  "c ir c u s", "s t ir s", "f ir m s", "b ir th d ay", "m ir r or"],
  controlled_or: ["c or n", "f or k", "h or n", "c or k", "b or n", "f or t", "p or ch", "t or ch",
                  "n or th", "sh or t", "s p or t", "s t or k", "s t or m", "th or n", "s n or t", "f or m",
                  "c or d", "l or d", "s or t", "p or t", "t or n", "w or n", "s c or ch", "f or th",
                  "s w or n", "h or s _e", "s t or m y", "c or n er", "h or n s", "f or k s", "s t or k s", "sh or t s",
                  "s p or t s", "f or t s", "b or d er", "m or n i ng", "f or t y", "s t or m s", "p or t er", "c or k s",
                  "c or d s", "f or m s", "th or n y", "p or k"],
  controlled_ur: ["b ur n", "t ur n", "h ur t", "c ur l", "s ur f", "c ur b", "t ur f", "h ur l",
                  "ch ur ch", "ch ur n", "b ur s t", "b l ur t", "s l ur p", "b ur p", "c ur d", "l ur k",
                  "n ur s _e", "p ur s _e", "c ur v _e", "t ur n i p", "c ur l y", "t ur k ey", "t ur t l e", "p ur p l e",
                  "h ur d l e", "s ur f er", "b ur n s", "t ur n s", "c ur l s", "h ur t s", "c ur b s", "b ur s t s",
                  "t ur n ed", "b ur n ed", "c ur l ed", "s p ur t", "th ur s d ay", "b ur g er"],

  // ---------- LONG VOWELS (magic e) ----------
  longvowels_a: ["c a k _e", "l a k _e", "m a k _e", "c a p _e", "t a p _e", "g a t _e", "p l a t _e", "n a m _e",
                 "g a m _e", "c a v _e", "w a v _e", "g r a p _e", "s n a k _e", "sh a d _e", "s k a t _e", "f l a m _e",
                 "b r a k _e", "ch a s _e", "c r a t _e", "p a s t _e", "b a k _e", "r a k _e", "d a t _e", "l a t _e",
                 "f a k _e", "s a l _e", "t a l _e", "wh a l _e", "p l a n _e", "sh a k _e", "b l a d _e", "t r a d _e",
                 "c r a n _e", "s t a k _e", "sh a p _e", "s c a l _e", "s l a t _e", "s t a g _e", "c a g _e", "p a g _e",
                 "g r a d _e", "f r a m _e", "s p a c _e", "p l a c _e", "g r a c _e", "t r a c _e", "b l a z _e", "g l a z _e",
                 "b r a v _e", "sh a v _e", "e s c a p _e", "m i s t a k _e", "b e h a v _e"],
  longvowels_e: ["th e s _e", "th e m _e", "sc e n _e", "g e n _e", "m e r _e", "h e r _e", "m e m _e", "c e d _e",
                 "sch e m _e", "s ph e r _e", "d e l e t _e", "a th l e t _e", "c o m p e t _e", "c o n c e d _e", "r e c e d _e", "p r e c e d _e",
                 "e x t r e m _e", "s u p r e m _e", "s e r e n _e", "s e v e r _e", "c o n v e n _e", "a d h e r _e", "t r a p e z _e", "i m p e d _e",
                 "th e m _e s", "sc e n _e s", "g e n _e s", "a th l e t _e s", "s ph e r _e s", "sch e m _e s", "m e m _e s", "d e l e t _e d"],
  longvowels_i: ["b i k _e", "k i t _e", "f i v _e", "l i n _e", "p i n _e", "r i d _e", "h i d _e", "t i m _e",
                 "d i m _e", "b r i d _e", "sh i n _e", "s p i n _e", "s t r i p _e", "s m i l _e", "s l i d _e", "p r i z _e",
                 "wh i t _e", "s w i p _e", "m i c _e", "r i c _e", "d i c _e", "p i p _e", "w i p _e", "m i l _e",
                 "t i l _e", "s i d _e", "h i k _e", "n i n _e", "h i v _e", "d r i v _e", "v i n _e", "s t r i d _e",
                 "g l i d _e", "ch i m _e", "s l i m _e", "w i d _e", "r i p _e", "p r i d _e", "s p i c _e", "t r i b _e",
                 "g r i m _e", "s t r i k _e", "i n s i d _e", "b e s i d _e", "a l i v _e", "p o l i t _e"],
  longvowels_o: ["b o n _e", "c o n _e", "h o m _e", "h o p _e", "r o p _e", "r o s _e", "n o s _e", "n o t _e",
                 "h o l _e", "p o l _e", "ch o k _e", "d o m _e", "g l o b _e", "s m o k _e", "s t o v _e", "s t o n _e",
                 "ph o n _e", "c o d _e", "r o d _e", "j o k _e", "p o k _e", "b r o k _e", "h o s _e", "th o s _e",
                 "m o l _e", "v o t _e", "r o b _e", "c o v _e", "s t o l _e", "s l o p _e", "s c o p _e", "c l o s _e",
                 "ch o s _e", "f r o z _e", "wr o t _e", "e x p l o d _e", "e r o d _e", "a l o n _e", "s t r o k _e"],
  longvowels_u: ["c u b _e", "c u t _e", "t u b _e", "t u n _e", "m u l _e", "m u t _e", "d u n _e", "f l u t _e",
                 "p l u m _e", "p r u n _e", "r u l _e", "f u s _e", "h u g _e", "f u m _e", "d u k _e", "r u d _e",
                 "c r u d _e", "b r u t _e", "l u t _e", "d u d _e", "r u n _e", "s p r u c _e", "t r u c _e", "c u b _e s",
                 "t u n _e s", "m u l _e s", "f l u t _e s", "p l u m _e s", "r u l _e s", "c o n f u s _e", "e x c u s _e", "r e f u s _e",
                 "p e r f u m _e"],

  // ---------- CONSONANT BLENDS ----------
  consonantblend_l: ["b l i m p", "c l a m", "c l a p", "c l o ck", "f l a g", "f l a p", "f l o ss", "g l a d",
                     "g l a ss", "p l u m", "p l u g", "s l i p", "s l e d", "s l a m", "f l i p", "b l o b",
                     "b l a ck", "c l u b", "c l i ff", "p l a n", "b l o t", "s l o t", "f l a t", "c l i p",
                     "g l u m", "p l o t", "f l o p", "s l a p", "f l i ck", "b l e n d", "p l a n k", "c l u m p",
                     "s l e p t", "b l a s t", "b l i n k", "b l o ck", "f l i n t", "f l o ck", "g l a n d", "g l o b _e",
                     "s l i d _e", "s l i m _e", "f l a sh", "b l i n d", "f l igh t", "s l e d s", "c l a p s", "f l a g s",
                     "b l o ck s", "g l a ss e s"],
  consonantblend_r: ["c r a b", "d r u m", "f r o g", "g r i n", "t r i p", "b r i ck", "d r e ss", "g r a ss",
                     "t r u ck", "t r a p", "c r i b", "b r u sh", "d r i p", "g r a b", "p r o p", "p r e ss",
                     "t r o t", "b r a g", "c r o p", "c r u s t", "d r o p", "f r o m", "g r i p", "g r u b",
                     "t r i m", "t r a ck", "c r a ck", "p r i n t", "f r o s t", "t r u n k", "b r a n ch", "d r i n k",
                     "c r a sh", "t r a sh", "g r a s p", "b r i s k", "c r i s p", "t r u s t", "b r e a d", "d r a f t",
                     "t r a ck s", "f r o g s", "c r a b s", "g r a n d", "b r a n d", "t r a m p", "d r i f t", "p r o m p t"],
  consonantblend_s: ["s t o p", "s t e p", "s p i n", "s p o t", "s n a p", "s n a ck", "s w i m", "s k i p",
                     "s k u n k", "s m e ll", "s m a sh", "s c a b", "s c a n", "s t i ck", "s t a m p", "s p i ll",
                     "s n i ff", "s w i ng", "s t a b", "s t e m", "s n i p", "s n u g", "s p u n", "s w a m",
                     "s k i d", "s k i n", "s t a ck", "s t u ck", "s c r u b", "s t r a p", "s t o m p", "s p l a sh",
                     "s t r i p", "s p r i ng", "s t r o ng", "s c r a p", "s p e n d", "s w e p t", "s t i ng", "s m o ck",
                     "s k i ll", "s t i ff", "s p l i t", "s t r e t ch"],

  // ---------- DIAGRAPHS ----------
  diagraphs_ch: ["ch i n", "ch i p", "ch o p", "ch a t", "ch i ck", "ch e ss", "r i ch", "m u ch",
                 "s u ch", "l u n ch", "b e n ch", "b u n ch", "ch i m p", "ch a m p", "ch a p", "ch u g",
                 "ch e s t", "ch e ck", "p i n ch", "p u n ch", "c r u n ch", "r a n ch", "m u n ch", "h u n ch",
                 "ch i ll", "ch o m p", "b r a n ch", "ch i p s", "ch o p s", "ch i ck s", "b e n ch e s", "l u n ch e s",
                 "ch e s t s", "ch i m p s", "ch u n k", "ch a r t", "ch i l d", "ch i ck e n"],
  diagraphs_ng: ["r i ng", "s i ng", "k i ng", "w i ng", "s o ng", "l o ng", "l u ng", "h a ng",
                 "b a ng", "f a ng", "s w i ng", "s t i ng", "s l i ng", "s t r i ng", "r a ng", "s a ng",
                 "d i ng", "b r i ng", "c l i ng", "f l i ng", "c l a ng", "p r o ng", "s t r o ng", "h u ng",
                 "s u ng", "r u ng", "s t u ng", "r i ng s", "k i ng s", "w i ng s", "s o ng s", "s w i ng s",
                 "s i ng er", "h a ng er", "s p r i ng", "s t r i ng s", "s w i ng i ng", "b e l o ng", "y ou ng"],
  diagraphs_sh: ["sh i p", "sh o p", "sh e ll", "sh u t", "sh e d", "sh i n", "f i sh", "d i sh",
                 "w i sh", "c a sh", "r a sh", "c r a sh", "b r u sh", "f l a sh", "s p l a sh", "sh r u b",
                 "sh a ck", "sh o ck", "sh o t", "sh i f t", "sh r i m p", "h u sh", "r u sh", "d a sh",
                 "f r e sh", "t r a sh", "f l u sh", "m e sh", "sh i p s", "sh o p s", "sh e ll s", "f i sh e s",
                 "d i sh e s", "w i sh e s", "sh r i m p s", "sh e l f", "sh a d ow", "sh o pp er", "sh i v er", "sh i n y",
                 "sh i n _e"],
  diagraphs_th: ["th i n", "th i ck", "th i n k", "p a th", "b a th", "m a th", "m o th", "c l o th",
                 "w i th", "th i s", "th a t", "th e m", "th e n", "th a n", "th u d", "th u m p",
                 "th a n k", "th r i ll", "th r o b", "b r o th", "f r o th", "s l o th", "t e n th", "d e p th",
                 "w i d th", "th e f t", "b a th s", "p a th s", "m o th s", "th i ng", "th i ng s", "th i n k s",
                 "th u n d er", "th r ee", "th r i f t", "t oo th"],

  // ---------- VOWEL PAIRS ----------
  // Long A
  vp_ai: ["r ai n", "t r ai n", "b r ai n", "p ai n t", "m ai l", "n ai l", "s n ai l", "t ai l",
          "s ai l", "ch ai n", "p ai l", "w ai t", "m ai d", "p ai d", "g r ai n", "d r ai n",
          "s t ai n", "m ai n", "p l ai n", "f ai n t", "r ai d", "b ai t", "h ai l", "j ai l",
          "r ai l", "t r ai l", "c l ai m", "s p r ai n", "r ai n y", "t r ai n s", "s n ai l s", "p ai n t s",
          "w ai t s", "m ai l b o x", "s t r ai n", "ch ai n s", "b r ai d", "r ai s i n"],
  vp_ay: ["p l ay", "s t ay", "t r ay", "c l ay", "g r ay", "s p r ay", "s w ay", "s t r ay",
          "p r ay", "b r ay", "p l ay s", "s t ay s", "t r ay s", "d ay s", "w ay s", "p l ay er",
          "s t ay ed", "p l ay ed", "s p r ay ed", "h ay s t a ck", "s u nd ay", "h o l i d ay", "m o n d ay", "f r i d ay",
          "s a t ur d ay", "b ir th d ay", "s p r ay s", "s t r ay s", "j ay s", "r ay s", "b ay s", "m ay b e",
          "a l w ay s", "a n y w ay", "r ai l w ay", "s u b w ay", "d e l ay", "r e l ay", "o k ay", "a w ay",
          "t o d ay", "d e c ay"],
  vp_ey_a: ["g r ey", "p r ey", "o b ey", "c o n v ey", "s ur v ey", "o s p r ey", "d i s o b ey", "g r ey s",
            "p r ey s", "o b ey s", "c o n v ey s", "s ur v ey s", "p r ey ed", "o b ey ed", "c o n v ey ed", "s ur v ey ed",
            "o s p r ey s", "s ur v ey or", "c o n v ey or", "o b ey i ng", "p r ey i ng", "s ur v ey i ng", "h ey d ay"],

  // Long E
  vp_ee: ["t r ee", "f r ee", "th r ee", "g r ee n", "sh ee p", "f ee t", "s ee d", "s l ee p",
          "qu ee n", "ch ee k", "w ee k", "j ee p", "b ee f", "t ee th", "s t r ee t", "s w ee t",
          "f ee l", "h ee l", "wh ee l", "d ee p", "k ee p", "n ee d", "s ee n", "sh ee t",
          "c r ee k", "g r ee t", "s t ee p", "s w ee p", "b ee s", "s ee d s", "t r ee s", "s p ee d",
          "s t ee l", "s p ee ch", "b r ee z _e"],
  vp_ea: ["b ea ch", "r ea d", "l ea f", "m ea t", "s ea l", "t ea m", "d r ea m", "c l ea n",
          "c r ea m", "p ea ch", "b ea n", "h ea t", "wh ea t", "s p ea k", "m ea l", "s ea t",
          "n ea t", "b ea t", "l ea k", "w ea k", "s t ea m", "s t r ea m", "b ea s t", "f ea s t",
          "ch ea p", "l ea f s", "b ea n s", "t ea m s", "s ea l s", "b ea ch es", "s p ea k er", "d ea l",
          "j ea n s", "t ea ch"],
  vp_ie_e: ["ch ie f", "th ie f", "f ie l d", "sh ie l d", "b r ie f", "y ie l d", "g r ie f", "p r ie s t",
            "w ie l d", "n ie c _e", "p ie c _e", "sh r ie k", "s ie g _e", "b e l ie f", "r e l ie f", "th ie v _e s",
            "f ie l d s", "sh ie l d s", "a ch ie v _e", "b e l ie v _e", "g r ie v _e", "ch ie f s", "y ie l d s", "m o v ie",
            "c oo k ie", "b ir d ie"],
  vp_ey_e: ["m o n k ey", "d o n k ey", "h o n ey", "m o n ey", "t ur k ey", "h o ck ey", "j o ck ey", "ch i m n ey",
            "v a ll ey", "a ll ey", "t r o ll ey", "k i d n ey", "b ar l ey", "p u ll ey", "g a ll ey", "j er s ey",
            "m e d l ey", "k ey s", "ch u t n ey", "a bb ey", "t ur k ey s", "a ll ey s", "v a ll ey s", "m o n k ey s",
            "d o n k ey s", "h o n ey b ee"],

  // Long I
  vp_ie_i: ["c r ie d", "f r ie d", "t r ie d", "d r ie d", "s p ie d", "c r ie s", "f r ie s", "t r ie s",
            "d r ie s", "s p ie s", "t ie s", "p ie s", "l ie s", "f l ie s", "s k ie s", "m a g p ie",
            "u n t ie", "n e ck t ie", "d e n ie d", "r e l ie d", "d e f ie d", "r e p l ie d", "a pp l ie d", "s u pp l ie d",
            "r e l ie s", "d e n ie s", "m a g p ie s", "b ow t ie"],
  vp_igh: ["n igh t", "l igh t", "r igh t", "f igh t", "t igh t", "b r igh t", "f l igh t", "m igh t",
           "s igh t", "s l igh t", "f r igh t", "t igh t s", "l igh t s", "n igh t s", "f igh t s", "h igh w ay",
           "d e l igh t", "t o n igh t", "u p r igh t", "a l r igh t", "p l igh t", "b l igh t", "s igh t s", "m igh t y",
           "h igh er", "t igh t er", "b r igh t er", "l igh t er", "r igh t s", "f r igh t e n", "f l igh t s", "t w i l igh t",
           "s u n l igh t", "m oo n l igh t", "h igh l igh t", "s l igh t l y"],

  // Long O
  vp_oa: ["b oa t", "c oa t", "g oa t", "r oa d", "t oa d", "s oa p", "l oa f", "f oa m",
          "c oa ch", "f l oa t", "t oa s t", "g r oa n", "c l oa k", "r oa s t", "m oa n", "l oa n",
          "m oa t", "c r oa k", "c oa s t", "b oa s t", "g oa l", "s oa k", "l oa d", "th r oa t",
          "r oa m"],
  vp_ow_o: ["s n ow", "s l ow", "g r ow", "g l ow", "c r ow", "b l ow", "th r ow", "b ow l",
            "f l ow", "sh ow n", "g r ow n", "b l ow n", "f l ow n", "th r ow n", "w i n d ow", "y e ll ow",
            "p i ll ow", "sh a d ow", "a rr ow", "e l b ow", "r ai n b ow", "s n ow m a n", "s l ow l y", "b l ow s",
            "g r ow s", "g l ow s", "c r ow s", "t o m o rr ow", "w i n d ow s", "p i ll ow s", "sh a d ow s", "f o ll ow",
            "s w a ll ow", "m e ll ow", "h o ll ow", "b e l ow", "ow n er", "kn ow n", "sh ow s", "b ow l s",
            "b ow t ie"],
  vp_oe: ["g oe s", "t oe s", "h oe s", "f oe s", "o b oe", "t i p t oe", "a l oe", "w oe s",
          "t oe d", "h oe d", "o b oe s", "t i p t oe s", "t i p t oe d", "a l oe s", "h e r oe s", "t oe n ai l",
          "h oe d ow n", "h oe i ng", "t oe i ng", "f l oe s"],

  // Long U
  vp_ue: ["b l ue", "g l ue", "c l ue", "t r ue", "c l ue s", "g l ue d", "b l ue s", "g l ue s",
          "i ss ue", "t i ss ue", "r e s c ue", "s t a t ue", "v a l ue", "v e n ue", "ar g ue", "a v e n ue",
          "u n t r ue", "p ur s ue", "f o n d ue", "c ue s", "h ue s", "d ue s", "s u b d ue", "c l ue l e ss",
          "b l ue b ir d", "b l ue b e ll", "t r ue l y", "v a l ue s", "s t a t ue s", "r e s c ue s", "r e s c ue d", "ar g ue s",
          "ar g ue d", "i ss ue s", "i ss ue d"],
  vp_ew: ["s t ew", "c r ew", "d r ew", "g r ew", "f l ew", "b l ew", "s c r ew", "th r ew",
          "b r ew", "sh r ew", "n ew t", "n ew s", "j ew e l", "n e ph ew", "c ur f ew", "c a sh ew",
          "m i l d ew", "ch ew s", "s t ew s", "s c r ew s", "c r ew s", "b r ew s", "s c r ew ed", "sh r ew d",
          "n ew l y", "b r ew er", "ch ew y", "d ew y", "f ew er", "s k ew er", "j ew e l s", "j ew e l er",
          "n ew b or n"],
  vp_ui: ["f r ui t", "s ui t", "j ui c _e", "c r ui s _e", "b r ui s _e", "s ui t s", "f r ui t s", "j ui c y",
          "s l ui c _e", "b r ui s _e d", "c r ui s _e d", "f r ui t y", "r e c r ui t", "p ur s ui t", "l aw s ui t", "w e t s ui t",
          "b r ui s er", "c r ui s er", "j ui c er", "s ui t or", "j ui c _e s", "c r ui s _e s", "p ur s ui t s", "s ui t ed",
          "s ui t c a s _e", "b r ui s i ng", "c r ui s i ng"],
  vp_oo_long: ["m oo n", "s p oo n", "f oo d", "p oo l", "t oo l", "b oo t", "r oo t", "r oo f",
               "b r oo m", "r oo m", "s oo n", "n oo n", "s c oo p", "h oo p", "t oo th", "b oo m",
               "c oo l", "h oo t", "l oo p", "m oo d", "m oo s _e", "p r oo f", "sh oo t", "s t oo l",
               "s w oo p", "g r oo m", "b l oo m", "g oo s _e"],

  // Other sounds
  vp_oo_short: ["b oo k", "c oo k", "l oo k", "h oo k", "f oo t", "g oo d", "w oo d", "w oo l",
                "h oo d", "t oo k", "sh oo k", "b r oo k", "s t oo d", "n oo k", "r oo k", "c r oo k",
                "s oo t", "b oo k s", "c oo k s", "l oo k s", "h oo k s", "w oo d s", "w oo d e n", "w oo ll y",
                "h oo d ie"],
  vp_ou: ["c l ou d", "l ou d", "m ou th", "s ou th", "r ou n d", "s ou n d", "g r ou n d", "p ou n d",
          "sh ou t", "c ou ch", "p ou ch", "c ou n t", "p r ou d", "n ou n", "s c ou t", "s p r ou t",
          "t r ou t", "s n ou t", "s p ou t", "f ou n d", "h ou n d", "b ou n d", "m ou s _e", "h ou s _e"],
  vp_ow_ou: ["t ow n", "b r ow n", "c r ow n", "c l ow n", "d ow n", "g ow n", "f r ow n", "h ow l",
             "g r ow l", "p l ow", "c r ow d", "d r ow n", "p r ow l", "s c ow l", "t ow e l", "p ow d er",
             "ow l s", "c ow s", "b r ow", "t ow n s", "f l ow er", "sh ow er", "t ow er", "p ow er",
             "c ow b oy", "c ow ar d", "d ow n t ow n", "b r ow n ie", "c r ow n s", "c l ow n s", "g ow n s", "a ll ow",
             "n ow a d ay s", "h ow e v er", "f l ow er s", "p ow er s", "sh ow er s", "g r ow l s", "f r ow n s", "d r ow n s",
             "p r ow l er", "c r ow d s", "b r ow s er"],
  vp_oi: ["c oi n", "b oi l", "s oi l", "f oi l", "j oi n", "p oi n t", "m oi s t", "s p oi l",
          "c oi l", "t oi l", "c oi n s", "j oi n t", "n oi s _e", "v oi c _e", "ch oi c _e", "v oi d",
          "a v oi d", "b r oi l", "t oi l e t", "c oi l s", "oi l y", "h oi s t", "j oi n s", "p oi n t s"],
  vp_oy: ["p l oy", "e n j oy", "b oy s", "t oy s", "c ow b oy", "a nn oy", "e m p l oy", "d e p l oy",
          "d e c oy", "a ll oy", "oy s t er", "r oy a l", "l oy a l", "j oy f u l", "e n v oy", "c o n v oy",
          "a h oy", "t o m b oy", "j oy s", "e n j oy s", "b oy h oo d", "j oy s t i ck", "e m p l oy er", "e n j oy ed",
          "d e s t r oy", "c oy o t e"],
  vp_au: ["h au l", "m au l", "f au l t", "v au l t", "h au n t", "t au n t", "l au n ch", "s au c _e",
          "c au s _e", "p au s _e", "j au n t", "f l au n t", "f r au d", "au th or", "s au c er", "f au c e t",
          "h au l s", "s au n a", "v au l t s", "f au l t s", "g au n t", "h au n t s", "t au n t s", "l au n d r y",
          "au t o", "au g u s t"],
  vp_aw: ["c l aw", "d r aw", "s t r aw", "y aw n", "l aw n", "d aw n", "c r aw l", "h aw k",
          "sh aw l", "p aw s", "j aw s", "c l aw s", "f aw n", "p aw n", "d r aw n", "p r aw n",
          "s p aw n", "b r aw l", "s p r aw l", "aw f u l", "s aw d u s t", "s t r aw s", "d r aw s", "l aw n s",
          "h aw k s", "c r aw l s", "l aw n m ow er", "d r aw er", "d r aw i ng", "c r aw l i ng", "y aw n i ng", "sh aw l s"],
  vp_ea_short: ["b r ea d", "h ea d", "th r ea d", "s p r ea d", "b r ea th", "s w ea t", "d ea f", "h ea l th",
                "d r ea d", "t r ea d", "w ea l th", "s t ea l th", "th r ea t", "s w ea t er", "r ea d y", "h ea v y",
                "f ea th er", "w ea th er", "l ea th er", "h ea v e n", "m ea n t", "s t ea d y", "d ea l t", "m ea d ow"]
};

// names shown in the game for each set
const setLabels = {
  controlled_ar: "AR", controlled_er: "ER", controlled_ir: "IR", controlled_or: "OR", controlled_ur: "UR",
  longvowels_a: "Long A", longvowels_e: "Long E", longvowels_i: "Long I", longvowels_o: "Long O", longvowels_u: "Long U",
  consonantblend_l: "L Blends", consonantblend_r: "R Blends", consonantblend_s: "S Blends",
  diagraphs_ch: "CH", diagraphs_ng: "NG", diagraphs_sh: "SH", diagraphs_th: "TH",
  vp_ai: "AI", vp_ay: "AY", vp_ey_a: "EY (they)", vp_ee: "EE", vp_ea: "EA (sea)", vp_ie_e: "IE (chief)",
  vp_ey_e: "EY (key)", vp_ie_i: "IE (pie)", vp_igh: "IGH", vp_oa: "OA", vp_ow_o: "OW (snow)", vp_oe: "OE",
  vp_ue: "UE", vp_ew: "EW", vp_ui: "UI", vp_oo_long: "OO (moon)", vp_oo_short: "OO (book)", vp_ou: "OU",
  vp_ow_ou: "OW (cow)", vp_oi: "OI", vp_oy: "OY", vp_au: "AU", vp_aw: "AW", vp_ea_short: "EA (bread)"
};

// =====================================================
// TEAM COLOURS (header dropdowns)
// =====================================================
// 12 fun colours: [main, darker shade, text colour]
const teamColors = {
  Red:    ["#ff4b4b", "#c81e1e", "#fff"],
  Orange: ["#ff9a1f", "#d16400", "#fff"],
  Yellow: ["#ffd21f", "#c99a00", "#5a4200"],
  Green:  ["#38c95a", "#1c8a37", "#fff"],
  Blue:   ["#2fa8ff", "#0a6cc0", "#fff"],
  Pink:   ["#ff5fa8", "#d11f78", "#fff"],
  Purple: ["#a259ff", "#6a1fd1", "#fff"],
  Teal:   ["#14c2b0", "#0a8478", "#fff"],
  Lime:   ["#a6d90c", "#6f9400", "#2f3d00"],
  Sky:    ["#5fd0ff", "#1c8fc4", "#053a57"],
  Coral:  ["#ff7f6b", "#d4452f", "#fff"],
  Lavender: ["#c7a2ff", "#8a5bd6", "#3b1a73"]
};
// always starts as Red vs Blue
let teamColor = { t1: "Red", t2: "Blue" };

// =====================================================
// THEMES — same game, different look
// =====================================================
const themes = {
  coins: {
    cheers: ["Cha-ching!", "Ka-ching ka-ching!", "Money money!", "JACKPOT!"],
    title: "💰 Coin Blends", item: "💰", one: "coin", many: "coins", trophy: "🏆",
    burst: ["⭐", "⭐", "🌟"],
    sparkle: ["✨", "🌟", "⭐"],
    glit: ["✨", "⭐", "✨", "⭐", "✨", "✨"],
    superFx: ["🎆", "🌈", "⭐", "✨", "💰", "🎉", "🌟"],
    confetti: ["🎉", "⭐", "💰", "🎊", "🌟", "✨"],
    done: ["#ffd60a", "#ff5fa2", "#3ee07a", "#3cb4ff", "#b07cff", "#ff9a1f", "#ff5a5a", "#1fe0c4"]
  },
  diamond: {
    cheers: ["Bling!", "Shiny shiny!", "Sparkle-tastic!", "DIAMOND KING!"],
    title: "💎 Diamond Blends", item: "💎", one: "diamond", many: "diamonds", trophy: "👑",
    burst: ["💎", "✨", "💠"],
    sparkle: ["✨", "💎", "💠"],
    glit: ["✨", "💎", "✨", "💠", "✨", "💎"],
    superFx: ["💎", "🌈", "✨", "💠", "🎆", "👑", "🔮"],
    confetti: ["💎", "✨", "💠", "👑", "🎉", "🔷"],
    done: ["#5ee7ff", "#b18cff", "#ff8fe0", "#7dd3fc", "#a5b4fc", "#67f5d8", "#c4f1ff", "#f0a8ff"]
  },
  teddy: {
    cheers: ["Big bear hug!", "Squeeeze!", "Cuddle party!", "TEDDY TIME!"],
    title: "🧸 Teddy Bear Blends", item: "🧸", one: "teddy bear", many: "teddy bears", trophy: "🧸",
    burst: ["💖", "🎀", "💕"],
    sparkle: ["💕", "🎀", "✨"],
    glit: ["💕", "🎀", "✨", "💖", "🎀", "💕"],
    superFx: ["🧸", "💖", "🎀", "🌈", "🎈", "🍭", "🍯"],
    confetti: ["🧸", "💖", "🎀", "🎈", "🍭", "💕"],
    done: ["#ffadd2", "#ffcf99", "#fff07a", "#b8f2a0", "#9fe0ff", "#e0b3ff", "#ff9e9e", "#ffd6a5"]
  }
};
// =====================================================
// 🎨 15 MORE THEMES
// =====================================================
// =====================================================
// 🎨 15 EVEN MORE THEMES
// =====================================================
// =====================================================
// 🎨 15 FOOD THEMES
// =====================================================
Object.assign(themes, {
  taco: {
    cheers: ["Yum!", "Taco time!", "Spicy!", "TACO TUESDAY!"],
    title: "🌮 Taco Blends",
    item: "🌮",
    one: "taco",
    many: "tacos",
    trophy: "🌶️",
    burst: ["🌮", "🌶️", "🥑"],
    sparkle: ["🌶️", "✨", "🌮"],
    glit: ["✨", "🌶️", "✨", "🥑", "✨", "🌮"],
    superFx: ["🌮", "🌶️", "🥑", "🍅", "🧀", "🎉", "✨"],
    confetti: ["🌮", "🌶️", "🥑", "🍅", "🧀", "✨"],
    done: ["#fcdb9f", "#c0d79a", "#face83", "#9dca83", "#dfe7dd", "#ffded5", "#e8f6cd", "#fff0b1"]
  },
  sushi: {
    cheers: ["Yum!", "Sushi time!", "Fresh!", "SUSHI PARTY!"],
    title: "🍣 Sushi Blends",
    item: "🍣",
    one: "sushi",
    many: "sushi",
    trophy: "🍱",
    burst: ["🍣", "🍙", "🐟"],
    sparkle: ["🍙", "✨", "🍣"],
    glit: ["✨", "🍙", "✨", "🍣", "✨", "🐟"],
    superFx: ["🍣", "🍱", "🍙", "🐟", "🥢", "🎉", "✨"],
    confetti: ["🍣", "🍱", "🍙", "🐟", "🥢", "✨"],
    done: ["#ffdacc", "#b3b1ae", "#ffc5b0", "#888a8a", "#dfecf6", "#ffe3eb", "#e8fae3", "#fff4c7"]
  },
  ramen: {
    cheers: ["Slurp!", "Noodle time!", "Yummy!", "RAMEN RUSH!"],
    title: "🍜 Noodle Blends",
    item: "🍜",
    one: "bowl",
    many: "bowls",
    trophy: "🥢",
    burst: ["🍜", "🥢", "🍥"],
    sparkle: ["🍥", "✨", "🍜"],
    glit: ["✨", "🍥", "✨", "🍜", "✨", "🥢"],
    superFx: ["🍜", "🥢", "🍥", "🥚", "🔥", "🎉", "✨"],
    confetti: ["🍜", "🥢", "🍥", "🥚", "🌶️", "✨"],
    done: ["#ffe4b8", "#f6b2a2", "#ffd89c", "#f18d80", "#dfeaec", "#ffe2e2", "#e8f9da", "#fff3be"]
  },
  apple: {
    cheers: ["Crunch!", "Apple-solutely!", "Fresh!", "APPLE-SOME!"],
    title: "🍎 Apple Blends",
    item: "🍎",
    one: "apple",
    many: "apples",
    trophy: "🍏",
    burst: ["🍎", "🍏", "🍃"],
    sparkle: ["🍃", "✨", "🍎"],
    glit: ["✨", "🍃", "✨", "🍎", "✨", "🍏"],
    superFx: ["🍎", "🍏", "🍃", "🌳", "🍐", "🎉", "✨"],
    confetti: ["🍎", "🍏", "🍃", "🌳", "🍐", "✨"],
    done: ["#f8b6b5", "#d1d0a9", "#f39593", "#b7c789", "#dfe0ee", "#ffd8e4", "#e8f0dc", "#ffeac0"]
  },
  avocado: {
    cheers: ["Guac on!", "Smooth!", "Avo-cado it!", "AVO-AWESOME!"],
    title: "🥑 Avocado Blends",
    item: "🥑",
    one: "avocado",
    many: "avocados",
    trophy: "🥗",
    burst: ["🥑", "🍃", "💚"],
    sparkle: ["🍃", "✨", "🥑"],
    glit: ["✨", "🍃", "✨", "🥑", "✨", "💚"],
    superFx: ["🥑", "🥗", "🍃", "🌿", "💚", "🎉", "✨"],
    confetti: ["🥑", "🥗", "🍃", "🌿", "💚", "✨"],
    done: ["#cce4ac", "#c7c5aa", "#b6d790", "#b5aa94", "#d1ebe5", "#f2e2dc", "#dcfad4", "#f2f4b8"]
  },
  corn: {
    cheers: ["Pop!", "Corn-tastic!", "Golden!", "CORN CRAZE!"],
    title: "🌽 Corn Blends",
    item: "🌽",
    one: "corn",
    many: "corn",
    trophy: "🍿",
    burst: ["🌽", "🍿", "🌾"],
    sparkle: ["🌾", "✨", "🌽"],
    glit: ["✨", "🌾", "✨", "🌽", "✨", "🍿"],
    superFx: ["🌽", "🍿", "🌾", "🚜", "☀️", "🎉", "✨"],
    confetti: ["🌽", "🍿", "🌾", "🚜", "☀️", "✨"],
    done: ["#fef1a0", "#d1e096", "#feea84", "#b7d27c", "#dfeedf", "#ffe5d6", "#e8fcce", "#fff6b2"]
  },
  grapes: {
    cheers: ["Grape job!", "Juicy!", "Purple power!", "GRAPE WIN!"],
    title: "🍇 Grape Blends",
    item: "🍇",
    one: "bunch",
    many: "bunches",
    trophy: "🍇",
    burst: ["🍇", "🍃", "💜"],
    sparkle: ["💜", "✨", "🍇"],
    glit: ["✨", "💜", "✨", "🍇", "✨", "🍃"],
    superFx: ["🍇", "💜", "🍃", "🌿", "🍬", "🎉", "✨"],
    confetti: ["🍇", "💜", "🍃", "🌿", "🍬", "✨"],
    done: ["#dab2e4", "#c9d1b8", "#c68cd4", "#b2c893", "#d8e1fb", "#f9d9f0", "#e2f0e8", "#f9eacc"]
  },
  orange: {
    cheers: ["Squeeze!", "Juicy!", "Orange you great!", "ORANGE CRUSH!"],
    title: "🍊 Orange Blends",
    item: "🍊",
    one: "orange",
    many: "oranges",
    trophy: "🧃",
    burst: ["🍊", "🍋", "💦"],
    sparkle: ["💦", "✨", "🍊"],
    glit: ["✨", "💦", "✨", "🍊", "✨", "🍋"],
    superFx: ["🍊", "🍋", "🧃", "💦", "🍃", "🎉", "✨"],
    confetti: ["🍊", "🍋", "🧃", "💦", "🍃", "✨"],
    done: ["#fed493", "#d1d896", "#fdc16c", "#b7cd7c", "#dfe7df", "#ffded6", "#e8f6ce", "#fff0b2"]
  },
  cherry: {
    cheers: ["Cherry on top!", "Sweet!", "Cherry good!", "CHERRY BOMB!"],
    title: "🍒 Cherry Blends",
    item: "🍒",
    one: "cherry",
    many: "cherries",
    trophy: "🍰",
    burst: ["🍒", "💖", "🍃"],
    sparkle: ["💖", "✨", "🍒"],
    glit: ["✨", "💖", "✨", "🍒", "✨", "🍃"],
    superFx: ["🍒", "🍰", "💖", "🍃", "🧁", "🎉", "✨"],
    confetti: ["🍒", "🍰", "💖", "🍃", "🧁", "✨"],
    done: ["#f5afc9", "#d1d0b0", "#ed87ad", "#b7c78e", "#dfe0f5", "#ffd8ea", "#e8f0e2", "#ffeac6"]
  },
  popcorn: {
    cheers: ["Pop pop!", "Popcorn time!", "Movie night!", "POPCORN PARTY!"],
    title: "🍿 Popcorn Blends",
    item: "🍿",
    one: "bucket",
    many: "buckets",
    trophy: "🎬",
    burst: ["🍿", "🎬", "⭐"],
    sparkle: ["⭐", "✨", "🍿"],
    glit: ["✨", "🍿", "✨", "🎬", "✨", "⭐"],
    superFx: ["🍿", "🎬", "🎞️", "⭐", "🎟️", "🎉", "✨"],
    confetti: ["🍿", "🎬", "🎞️", "⭐", "🎟️", "✨"],
    done: ["#fbd0c8", "#ffedb8", "#f8afa8", "#ffe697", "#dfeef7", "#ffe6ec", "#e8fce4", "#fff6c8"]
  },
  pancakes: {
    cheers: ["Flip flip!", "Yummy!", "Syrup time!", "PANCAKE PARTY!"],
    title: "🥞 Pancake Blends",
    item: "🥞",
    one: "stack",
    many: "stacks",
    trophy: "🍯",
    burst: ["🥞", "🍯", "🍓"],
    sparkle: ["🍯", "✨", "🥞"],
    glit: ["✨", "🍯", "✨", "🥞", "✨", "🍓"],
    superFx: ["🥞", "🍯", "🍓", "🍌", "🥛", "🎉", "✨"],
    confetti: ["🥞", "🍯", "🍓", "🍌", "🥛", "✨"],
    done: ["#f5dfc0", "#fee09f", "#edd0aa", "#fdd67c", "#dfe9ec", "#ffe1e2", "#e8f8da", "#fff2be"]
  },
  chocolate: {
    cheers: ["Yum!", "Choco-licious!", "Sweet!", "CHOCOLATE CRAZE!"],
    title: "🍫 Chocolate Blends",
    item: "🍫",
    one: "bar",
    many: "bars",
    trophy: "🍫",
    burst: ["🍫", "🍬", "✨"],
    sparkle: ["🍬", "✨", "🍫"],
    glit: ["✨", "🍬", "✨", "🍫", "✨", "🍭"],
    superFx: ["🍫", "🍬", "🍭", "🍩", "🧁", "🎉", "✨"],
    confetti: ["🍫", "🍬", "🍭", "🍩", "🧁", "✨"],
    done: ["#d6c5be", "#f5da9d", "#c3aea6", "#f8d579", "#d6e1ec", "#f7dae2", "#e0f0da", "#f7eabe"]
  },
  croissant: {
    cheers: ["Bonjour!", "Magnifique!", "Flaky!", "OUI OUI!"],
    title: "🥐 Croissant Blends",
    item: "🥐",
    one: "croissant",
    many: "croissants",
    trophy: "🥖",
    burst: ["🥐", "🥖", "☕"],
    sparkle: ["☕", "✨", "🥐"],
    glit: ["✨", "☕", "✨", "🥐", "✨", "🥖"],
    superFx: ["🥐", "🥖", "☕", "🧀", "🗼", "🎉", "✨"],
    confetti: ["🥐", "🥖", "☕", "🧀", "🗼", "✨"],
    done: ["#f7dcb3", "#d7c2ac", "#f1cc99", "#c0a896", "#dfe9e7", "#ffe0de", "#e8f8d6", "#fff2ba"]
  },
  pineapple: {
    cheers: ["Aloha!", "Tropical!", "Sweet!", "PINEAPPLE PARTY!"],
    title: "🍍 Pineapple Blends",
    item: "🍍",
    one: "pineapple",
    many: "pineapples",
    trophy: "🌴",
    burst: ["🍍", "🌴", "☀️"],
    sparkle: ["☀️", "✨", "🍍"],
    glit: ["✨", "☀️", "✨", "🍍", "✨", "🌴"],
    superFx: ["🍍", "🌴", "☀️", "🥥", "🌺", "🎉", "✨"],
    confetti: ["🍍", "🌴", "☀️", "🥥", "🌺", "✨"],
    done: ["#ffefb0", "#bdd9a0", "#ffe896", "#98c885", "#dfede5", "#ffe4dc", "#e8fcd4", "#fff6b8"]
  },
  cheese: {
    cheers: ["Cheese!", "Say cheese!", "Gouda job!", "CHEESY WIN!"],
    title: "🧀 Cheese Blends",
    item: "🧀",
    one: "wedge",
    many: "wedges",
    trophy: "🐭",
    burst: ["🧀", "🐭", "✨"],
    sparkle: ["🐭", "✨", "🧀"],
    glit: ["✨", "🐭", "✨", "🧀", "✨", "🐭"],
    superFx: ["🧀", "🐭", "🍕", "🥪", "⭐", "🎉", "✨"],
    confetti: ["🧀", "🐭", "🍕", "🥪", "⭐", "✨"],
    done: ["#ffe695", "#ffd07f", "#ffdc6f", "#ffbc58", "#dfeadf", "#ffe2d6", "#e8f9ce", "#fff3b2"]
  }
});

Object.assign(themes, {
  panda: {
    cheers: ["Yum bamboo!", "Panda-monium!", "So fluffy!", "PANDA PARTY!"],
    title: "🐼 Panda Blends",
    item: "🐼",
    one: "panda",
    many: "pandas",
    trophy: "🎋",
    burst: ["🐼", "🎋", "💚"],
    sparkle: ["🎋", "✨", "🐼"],
    glit: ["✨", "🎋", "✨", "🐼", "✨", "🍃"],
    superFx: ["🐼", "🎋", "🍃", "🌿", "💚", "🎉", "✨"],
    confetti: ["🐼", "🎋", "🍃", "🌿", "💚", "✨"],
    done: ["#d8f0d0", "#e6e6e6", "#ffe8f0", "#d0f0e8", "#f0f0d0", "#e0e8f0", "#ffe0d0", "#d8e8ff"]
  },
  frog: {
    cheers: ["Ribbit!", "Hop hop!", "Splash!", "FROGGY FUN!"],
    title: "🐸 Frog Blends",
    item: "🐸",
    one: "frog",
    many: "frogs",
    trophy: "🍀",
    burst: ["🐸", "💦", "🍀"],
    sparkle: ["💦", "✨", "🍀"],
    glit: ["✨", "💦", "✨", "🍀", "✨", "🐸"],
    superFx: ["🐸", "🍀", "💦", "🌿", "🦋", "🎉", "✨"],
    confetti: ["🐸", "🍀", "💦", "🌿", "🦋", "✨"],
    done: ["#c8f0b0", "#e0f5a0", "#b8f0d0", "#fff0a0", "#d0f5c0", "#a8e8c0", "#ffe8a0", "#c0f0e0"]
  },
  lion: {
    cheers: ["Roar!", "Mighty roar!", "King of the jungle!", "LION POWER!"],
    title: "🦁 Lion Blends",
    item: "🦁",
    one: "lion",
    many: "lions",
    trophy: "👑",
    burst: ["🦁", "👑", "⭐"],
    sparkle: ["⭐", "✨", "👑"],
    glit: ["✨", "👑", "✨", "⭐", "✨", "🦁"],
    superFx: ["🦁", "👑", "🌴", "⭐", "🔥", "🎉", "✨"],
    confetti: ["🦁", "👑", "⭐", "🌴", "🔥", "✨"],
    done: ["#ffe0a0", "#ffd0a0", "#fff0b0", "#ffc8a0", "#f0e0a0", "#ffd8b0", "#f5e8b0", "#ffe8c0"]
  },
  penguin: {
    cheers: ["Waddle waddle!", "Slide!", "Brrr-illiant!", "PENGUIN PARTY!"],
    title: "🐧 Penguin Blends",
    item: "🐧",
    one: "penguin",
    many: "penguins",
    trophy: "🧊",
    burst: ["🐧", "❄️", "🧊"],
    sparkle: ["❄️", "✨", "🧊"],
    glit: ["✨", "❄️", "✨", "🧊", "✨", "🐧"],
    superFx: ["🐧", "❄️", "🧊", "🐟", "⛄", "🎉", "✨"],
    confetti: ["🐧", "❄️", "🧊", "🐟", "⛄", "✨"],
    done: ["#d4efff", "#c8e8ff", "#e0f0ff", "#ffe0c8", "#d0f0f5", "#e8e0ff", "#d8f5ff", "#fff0d0"]
  },
  octopus: {
    cheers: ["Wiggle wiggle!", "Eight arms!", "Splash!", "OCTO-AWESOME!"],
    title: "🐙 Octopus Blends",
    item: "🐙",
    one: "octopus",
    many: "octopuses",
    trophy: "🌊",
    burst: ["🐙", "💦", "🌊"],
    sparkle: ["💦", "✨", "🌊"],
    glit: ["✨", "💦", "✨", "🌊", "✨", "🐙"],
    superFx: ["🐙", "🦑", "🌊", "💦", "🐚", "🎉", "✨"],
    confetti: ["🐙", "🦑", "🌊", "💦", "🐚", "✨"],
    done: ["#e8c8f5", "#ffc8e0", "#c8e0ff", "#d8f0e8", "#f5d0f0", "#d0c8ff", "#ffe0f0", "#c8f0f5"]
  },
  bunny: {
    cheers: ["Hop hop!", "Bunny hop!", "So fluffy!", "HOPPY DAY!"],
    title: "🐰 Bunny Blends",
    item: "🐰",
    one: "bunny",
    many: "bunnies",
    trophy: "🥕",
    burst: ["🐰", "🥕", "🌸"],
    sparkle: ["🌸", "✨", "🥕"],
    glit: ["✨", "🥕", "✨", "🌸", "✨", "🐰"],
    superFx: ["🐰", "🥕", "🌸", "🌷", "🐇", "🎉", "✨"],
    confetti: ["🐰", "🥕", "🌸", "🌷", "🐇", "✨"],
    done: ["#ffd8e8", "#e8f5d0", "#d8e8ff", "#fff0c8", "#f0d8ff", "#d0f5e0", "#ffe0d0", "#fff8d0"]
  },
  donut: {
    cheers: ["Yum!", "Sweet!", "Sprinkle time!", "DONUT STOP!"],
    title: "🍩 Donut Blends",
    item: "🍩",
    one: "donut",
    many: "donuts",
    trophy: "🍩",
    burst: ["🍩", "🍬", "✨"],
    sparkle: ["🍬", "✨", "🍩"],
    glit: ["✨", "🍬", "✨", "🍩", "✨", "🍭"],
    superFx: ["🍩", "🍬", "🍭", "🧁", "🍫", "🎉", "✨"],
    confetti: ["🍩", "🍬", "🍭", "🧁", "🍫", "✨"],
    done: ["#ffc8dc", "#ffe0a8", "#d8f0ff", "#e8d0ff", "#d0f5d8", "#fff0b8", "#ffd0c8", "#c8f0f5"]
  },
  cupcake: {
    cheers: ["Sweet!", "Frosting!", "Yummy!", "CUPCAKE PARTY!"],
    title: "🧁 Cupcake Blends",
    item: "🧁",
    one: "cupcake",
    many: "cupcakes",
    trophy: "🎂",
    burst: ["🧁", "🍒", "✨"],
    sparkle: ["🍒", "✨", "🧁"],
    glit: ["✨", "🍒", "✨", "🧁", "✨", "🎂"],
    superFx: ["🧁", "🎂", "🍒", "🍰", "🎉", "🎈", "✨"],
    confetti: ["🧁", "🎂", "🍒", "🍰", "🎈", "✨"],
    done: ["#c8f0f5", "#ffd8e0", "#fff0b8", "#e0d0ff", "#d0f5d8", "#ffe0c8", "#c8e8ff", "#f5d0f0"]
  },
  watermelon: {
    cheers: ["Juicy!", "Splash!", "Melon-tastic!", "WATERMELON WOW!"],
    title: "🍉 Watermelon Blends",
    item: "🍉",
    one: "slice",
    many: "slices",
    trophy: "🍉",
    burst: ["🍉", "💦", "🍃"],
    sparkle: ["💦", "✨", "🍃"],
    glit: ["✨", "💦", "✨", "🍉", "✨", "🍃"],
    superFx: ["🍉", "🍓", "💦", "🍃", "🍹", "🎉", "✨"],
    confetti: ["🍉", "🍓", "💦", "🍃", "🍹", "✨"],
    done: ["#ffc8c8", "#d0f5c0", "#ffd8d8", "#e0f5c8", "#ffe0e0", "#c8f0d0", "#ffd0d8", "#e8f5c0"]
  },
  candy: {
    cheers: ["Sweet!", "Lick lick!", "Candy time!", "SUGAR RUSH!"],
    title: "🍭 Candy Blends",
    item: "🍭",
    one: "lollipop",
    many: "lollipops",
    trophy: "🍬",
    burst: ["🍭", "🍬", "✨"],
    sparkle: ["🍬", "✨", "🍭"],
    glit: ["✨", "🍬", "✨", "🍭", "✨", "🍬"],
    superFx: ["🍭", "🍬", "🍫", "🧁", "🍩", "🎉", "✨"],
    confetti: ["🍭", "🍬", "🍫", "🧁", "🍩", "✨"],
    done: ["#ffc8b8", "#ffe0b0", "#fff0c0", "#ffd8c8", "#ffe8d0", "#ffd0b0", "#fff0d8", "#ffc0c0"]
  },
  basketball: {
    cheers: ["Swish!", "Bounce bounce!", "Slam dunk!", "BUCKETS!"],
    title: "🏀 Basketball Blends",
    item: "🏀",
    one: "ball",
    many: "balls",
    trophy: "🏆",
    burst: ["🏀", "⭐", "📣"],
    sparkle: ["⭐", "✨", "🏀"],
    glit: ["✨", "🏀", "✨", "⭐", "✨", "📣"],
    superFx: ["🏀", "🏆", "⭐", "📣", "🔥", "🎉", "✨"],
    confetti: ["🏀", "🏆", "⭐", "📣", "🔥", "✨"],
    done: ["#ffd8a0", "#ffe0b0", "#ffc8a0", "#fff0c0", "#ffd0a8", "#f5e0b8", "#ffe8c8", "#ffc890"]
  },
  racecar: {
    cheers: ["Vroom!", "Beep beep!", "Zoom zoom!", "CHAMPION RACER!"],
    title: "🚗 Race Car Blends",
    item: "🚗",
    one: "car",
    many: "cars",
    trophy: "🏁",
    burst: ["🚗", "🏁", "💨"],
    sparkle: ["🏁", "✨", "💨"],
    glit: ["✨", "🏁", "✨", "💨", "✨", "🚗"],
    superFx: ["🚗", "🏁", "🏆", "💨", "🔥", "🎉", "✨"],
    confetti: ["🚗", "🏁", "🏆", "💨", "🔥", "✨"],
    done: ["#ffc8c8", "#ffe0a0", "#d0e0ff", "#d8f0c8", "#fff0b0", "#ffd0b0", "#e0e0e0", "#c8e8ff"]
  },
  sunflower: {
    cheers: ["Bloom!", "Sunny day!", "So bright!", "SUNSHINE!"],
    title: "🌻 Sunflower Blends",
    item: "🌻",
    one: "sunflower",
    many: "sunflowers",
    trophy: "☀️",
    burst: ["🌻", "☀️", "🌼"],
    sparkle: ["☀️", "✨", "🌼"],
    glit: ["✨", "☀️", "✨", "🌼", "✨", "🌻"],
    superFx: ["🌻", "☀️", "🌼", "🐝", "🌷", "🎉", "✨"],
    confetti: ["🌻", "☀️", "🌼", "🐝", "🌷", "✨"],
    done: ["#fff0a0", "#ffe080", "#d8f0b0", "#ffd890", "#fff8b8", "#f0e8a0", "#ffe8a8", "#e8f0b0"]
  },
  crown: {
    cheers: ["Royal!", "Fit for a king!", "Long live the queen!", "ROYAL WIN!"],
    title: "👑 Crown Blends",
    item: "👑",
    one: "crown",
    many: "crowns",
    trophy: "🏰",
    burst: ["👑", "💎", "✨"],
    sparkle: ["💎", "✨", "👑"],
    glit: ["✨", "💎", "✨", "👑", "✨", "💎"],
    superFx: ["👑", "💎", "🏰", "⭐", "🎊", "🎉", "✨"],
    confetti: ["👑", "💎", "🏰", "⭐", "🎊", "✨"],
    done: ["#e0d0ff", "#ffe8a0", "#d0d8ff", "#ffd0e8", "#f0e0ff", "#fff0b8", "#d8e0ff", "#e8d8ff"]
  },
  guitar: {
    cheers: ["Rock on!", "Shred!", "Encore!", "ROCK STAR!"],
    title: "🎸 Rock Star Blends",
    item: "🎸",
    one: "guitar",
    many: "guitars",
    trophy: "🎤",
    burst: ["🎸", "🎵", "⭐"],
    sparkle: ["🎵", "✨", "⭐"],
    glit: ["✨", "🎵", "✨", "🎸", "✨", "🎶"],
    superFx: ["🎸", "🎤", "🎵", "🎶", "🔥", "🎉", "✨"],
    confetti: ["🎸", "🎤", "🎵", "🎶", "⭐", "✨"],
    done: ["#e0e0e0", "#ffc8d8", "#d8c8ff", "#c8f0ff", "#fff0a8", "#ffd0b8", "#d0f5c8", "#ffc8f0"]
  }
});

Object.assign(themes, {
  rocket: {
    cheers: ["Blast off!", "Zoom zoom!", "To the moon!", "ROCKET LAUNCH!"],
    title: "🚀 Rocket Blends",
    item: "🚀",
    one: "rocket",
    many: "rockets",
    trophy: "🪐",
    burst: ["🚀", "⭐", "🌙"],
    sparkle: ["⭐", "✨", "🌙"],
    glit: ["✨", "⭐", "🌙", "✨", "🪐", "⭐"],
    superFx: ["🚀", "🌙", "🪐", "⭐", "☄️", "🛸", "✨"],
    confetti: ["🚀", "⭐", "🌙", "🪐", "☄️", "✨"],
    done: ["#b3c0ff", "#d0b3ff", "#ffe08a", "#9fe8ff", "#ffb3d9", "#b5f5c8", "#ffc999", "#c9d1ff"]
  },
  unicorn: {
    cheers: ["Magical!", "Sparkle sparkle!", "Gallop gallop!", "MAGIC UNICORN!"],
    title: "🦄 Unicorn Blends",
    item: "🦄",
    one: "unicorn",
    many: "unicorns",
    trophy: "👑",
    burst: ["🦄", "🌈", "✨"],
    sparkle: ["✨", "💖", "🌈"],
    glit: ["✨", "💖", "✨", "🌈", "✨", "🦄"],
    superFx: ["🦄", "🌈", "💖", "✨", "☁️", "🪄", "🎉"],
    confetti: ["🦄", "🌈", "💖", "✨", "🪄", "☁️"],
    done: ["#ffc2e6", "#d9c2ff", "#bfe9ff", "#c9ffd9", "#fff1b8", "#ffd1c2", "#e8c2ff", "#b8f1ff"]
  },
  puppy: {
    cheers: ["Woof!", "Woof woof!", "Who's a good dog?", "BEST IN SHOW!"],
    title: "🐶 Puppy Blends",
    item: "🐶",
    one: "puppy",
    many: "puppies",
    trophy: "🦴",
    burst: ["🐶", "🦴", "🐾"],
    sparkle: ["🐾", "✨", "🦴"],
    glit: ["✨", "🐾", "✨", "🦴", "✨", "🐾"],
    superFx: ["🐶", "🦴", "🐾", "🐕", "🎾", "🎉", "✨"],
    confetti: ["🐶", "🦴", "🐾", "🎾", "🐕", "✨"],
    done: ["#ffd9b3", "#ffe9a8", "#c8f0c0", "#bfe3ff", "#ffc9c9", "#e6d1ff", "#ffdfa0", "#d4f1e0"]
  },
  kitty: {
    cheers: ["Meow!", "Purr-fect!", "Meow meow!", "PURR-FECT PAWS!"],
    title: "🐱 Kitty Blends",
    item: "🐱",
    one: "kitty",
    many: "kitties",
    trophy: "😻",
    burst: ["🐱", "🐾", "💖"],
    sparkle: ["🐾", "✨", "💖"],
    glit: ["✨", "🐾", "✨", "🐟", "✨", "🐾"],
    superFx: ["🐱", "😻", "🐾", "🐟", "🧶", "🎉", "✨"],
    confetti: ["🐱", "🐾", "🐟", "🧶", "😻", "✨"],
    done: ["#d9e0f0", "#ffd1e0", "#fff0b3", "#cfeee0", "#e4d4ff", "#ffe0c7", "#c7e6ff", "#f5d0f0"]
  },
  dino: {
    cheers: ["Roar!", "Stomp stomp!", "Rawr rawr!", "DINO-MIGHTY!"],
    title: "🦖 Dino Blends",
    item: "🦖",
    one: "dino",
    many: "dinos",
    trophy: "🦕",
    burst: ["🦖", "🦴", "🌋"],
    sparkle: ["🌿", "✨", "🦴"],
    glit: ["✨", "🌿", "✨", "🦴", "✨", "🥚"],
    superFx: ["🦖", "🦕", "🌋", "🥚", "🦴", "🌴", "🎉"],
    confetti: ["🦖", "🦕", "🥚", "🌴", "🌋", "🦴"],
    done: ["#c8f0b0", "#ffe9a0", "#b8e8d0", "#ffd0a0", "#d4f5a8", "#a8e0c8", "#fff0b0", "#c0e8ff"]
  },
  fish: {
    cheers: ["Splash!", "Glub glub!", "Swim swim!", "BIG FISH!"],
    title: "🐠 Fish Blends",
    item: "🐠",
    one: "fish",
    many: "fish",
    trophy: "🐳",
    burst: ["🐠", "💧", "🌊"],
    sparkle: ["💧", "✨", "🌊"],
    glit: ["✨", "💧", "✨", "🐟", "✨", "💧"],
    superFx: ["🐠", "🐳", "🐙", "💧", "🌊", "🦀", "🎉"],
    confetti: ["🐠", "🐟", "💧", "🌊", "🐙", "🦀"],
    done: ["#bfe9ff", "#b8f0e0", "#d0e0ff", "#ffd8c0", "#c8f0ff", "#e0d0ff", "#fff0b8", "#b0f0f0"]
  },
  pizza: {
    cheers: ["Yum!", "Extra cheesy!", "Mamma mia!", "PIZZA PARTY!"],
    title: "🍕 Pizza Blends",
    item: "🍕",
    one: "slice",
    many: "slices",
    trophy: "🍕",
    burst: ["🍕", "🧀", "🍅"],
    sparkle: ["🧀", "✨", "🍅"],
    glit: ["✨", "🧀", "✨", "🍅", "✨", "🍄"],
    superFx: ["🍕", "🧀", "🍅", "🍄", "🌶️", "🎉", "✨"],
    confetti: ["🍕", "🧀", "🍅", "🍄", "🌶️", "🎉"],
    done: ["#ffd9a0", "#ffb8a0", "#fff0a0", "#c8f0b0", "#ffc8c8", "#ffe0b0", "#f0d0a0", "#ffd0d0"]
  },
  icecream: {
    cheers: ["Yum yum!", "Lick lick!", "So cool!", "SUNDAE FUNDAY!"],
    title: "🍦 Ice Cream Blends",
    item: "🍦",
    one: "scoop",
    many: "scoops",
    trophy: "🍨",
    burst: ["🍦", "🍓", "🍒"],
    sparkle: ["🍒", "✨", "🍓"],
    glit: ["✨", "🍒", "✨", "🍓", "✨", "🍦"],
    superFx: ["🍦", "🍨", "🍧", "🍒", "🍓", "🎉", "✨"],
    confetti: ["🍦", "🍨", "🍧", "🍒", "🍓", "🎉"],
    done: ["#ffd1e8", "#d1f0ff", "#fff3b8", "#d9ffd1", "#e8d1ff", "#ffe0d1", "#d1fff0", "#ffd1d1"]
  },
  strawberry: {
    cheers: ["Berry nice!", "Juicy!", "Berry good!", "BERRY BLAST!"],
    title: "🍓 Strawberry Blends",
    item: "🍓",
    one: "strawberry",
    many: "strawberries",
    trophy: "🍰",
    burst: ["🍓", "🍒", "💖"],
    sparkle: ["💖", "✨", "🍓"],
    glit: ["✨", "🍓", "✨", "💖", "✨", "🍃"],
    superFx: ["🍓", "🍰", "🍒", "🍃", "💖", "🎉", "✨"],
    confetti: ["🍓", "🍰", "🍒", "🍃", "💖", "✨"],
    done: ["#ffc2cc", "#ffd9e0", "#d4f5c8", "#ffe0a8", "#ffb8c8", "#e8f5c0", "#ffd0d8", "#f5c8e8"]
  },
  soccer: {
    cheers: ["Kick!", "Goal!", "Great shot!", "GOOOAL!!"],
    title: "⚽ Soccer Blends",
    item: "⚽",
    one: "ball",
    many: "balls",
    trophy: "🏆",
    burst: ["⚽", "🥅", "⭐"],
    sparkle: ["⭐", "✨", "⚽"],
    glit: ["✨", "⚽", "✨", "⭐", "✨", "🥅"],
    superFx: ["⚽", "🥅", "🏆", "⭐", "📣", "🎉", "✨"],
    confetti: ["⚽", "🥅", "🏆", "⭐", "📣", "🎉"],
    done: ["#c8f0c0", "#fff0a8", "#b8e8ff", "#ffd0b0", "#e0f0b0", "#d0f5e0", "#ffe0a0", "#c8e0ff"]
  },
  balloon: {
    cheers: ["Pop pop!", "Up we go!", "Float float!", "BALLOON PARTY!"],
    title: "🎈 Balloon Blends",
    item: "🎈",
    one: "balloon",
    many: "balloons",
    trophy: "🎪",
    burst: ["🎈", "🎊", "✨"],
    sparkle: ["🎊", "✨", "🎈"],
    glit: ["✨", "🎊", "✨", "🎈", "✨", "🎉"],
    superFx: ["🎈", "🎊", "🎉", "🎁", "🎂", "🌈", "✨"],
    confetti: ["🎈", "🎊", "🎉", "🎂", "✨", "🎁"],
    done: ["#ffc2d1", "#c2e9ff", "#fff0a8", "#c8f5c0", "#e0c8ff", "#ffd8a8", "#b8f0f0", "#ffc8f0"]
  },
  star: {
    cheers: ["Twinkle!", "Shine bright!", "Star power!", "SUPERSTAR!"],
    title: "⭐ Star Blends",
    item: "⭐",
    one: "star",
    many: "stars",
    trophy: "🌟",
    burst: ["⭐", "🌟", "✨"],
    sparkle: ["✨", "🌟", "💫"],
    glit: ["✨", "🌟", "✨", "💫", "✨", "⭐"],
    superFx: ["⭐", "🌟", "💫", "✨", "🌠", "🌙", "🎉"],
    confetti: ["⭐", "🌟", "💫", "🌠", "✨", "🎉"],
    done: ["#fff0a0", "#ffe08a", "#d0d8ff", "#ffd8f0", "#c8f5ff", "#e8d8ff", "#ffe8b0", "#d8ffd8"]
  },
  bee: {
    cheers: ["Bzzz!", "Buzz buzz!", "Sweet as honey!", "QUEEN BEE!"],
    title: "🐝 Bee Blends",
    item: "🐝",
    one: "bee",
    many: "bees",
    trophy: "🍯",
    burst: ["🐝", "🍯", "🌼"],
    sparkle: ["🌼", "✨", "🍯"],
    glit: ["✨", "🌼", "✨", "🍯", "✨", "🐝"],
    superFx: ["🐝", "🍯", "🌼", "🌻", "🐞", "🎉", "✨"],
    confetti: ["🐝", "🍯", "🌼", "🌻", "🌷", "✨"],
    done: ["#fff0a0", "#ffe08a", "#d8f5b0", "#ffd8a0", "#fff8c0", "#ffe8c0", "#e8f0b0", "#ffecb0"]
  },
  butterfly: {
    cheers: ["Flutter!", "Flap flap!", "So pretty!", "BUTTERFLY BLOOM!"],
    title: "🦋 Butterfly Blends",
    item: "🦋",
    one: "butterfly",
    many: "butterflies",
    trophy: "🌺",
    burst: ["🦋", "🌸", "✨"],
    sparkle: ["🌸", "✨", "🦋"],
    glit: ["✨", "🌸", "✨", "🦋", "✨", "🌺"],
    superFx: ["🦋", "🌸", "🌺", "🌷", "🌼", "🎉", "✨"],
    confetti: ["🦋", "🌸", "🌺", "🌷", "🌼", "✨"],
    done: ["#e0ccff", "#ffcce0", "#cce8ff", "#ffe8cc", "#ccf5e0", "#f0ccff", "#fff0cc", "#ccd8ff"]
  },
  snow: {
    cheers: ["Brrr!", "Snow fun!", "Let it snow!", "SNOW DAY!"],
    title: "❄️ Snowflake Blends",
    item: "❄️",
    one: "snowflake",
    many: "snowflakes",
    trophy: "⛄",
    burst: ["❄️", "⛄", "✨"],
    sparkle: ["❄️", "✨", "💎"],
    glit: ["✨", "❄️", "✨", "⛄", "✨", "❄️"],
    superFx: ["❄️", "⛄", "🎿", "🧊", "☃️", "🎉", "✨"],
    confetti: ["❄️", "⛄", "🧊", "☃️", "🎿", "✨"],
    done: ["#d4efff", "#e0e8ff", "#d0f5f5", "#f0f8ff", "#e8e0ff", "#cce8ff", "#e0f5ff", "#d8e8ff"]
  }
});

Object.assign(themes, {
  gift: {
    cheers: ["Surprise!", "Ooh, presents!", "Gift-tastic!", "BIRTHDAY BONANZA!"],
    title: "🎁 Gift Blends", item: "🎁", one: "gift", many: "gifts", trophy: "🎁",
    burst: ["🎁", "🎀", "✨"],
    sparkle: ["🎀", "✨", "🎊"],
    glit: ["✨", "🎀", "✨", "🎊", "✨", "🎀"],
    superFx: ["🎁", "🎀", "🎉", "🎊", "🌈", "🎈", "✨"],
    confetti: ["🎁", "🎀", "🎊", "🎉", "✨", "🎈"],
    done: ["#ff5c7a", "#3ee07a", "#ffd60a", "#3cb4ff", "#b07cff", "#ff9a1f", "#ff8fd8", "#1fe0c4"]
  },
  pumpkin: {
    cheers: ["Pumpkin-tastic!", "Crunchy leaves!", "Harvest hooray!", "PUMPKIN PARTY!"],
    title: "🎃 Pumpkin Blends", item: "🎃", one: "pumpkin", many: "pumpkins", trophy: "🌻",
    burst: ["🍂", "🍁", "🎃"],
    sparkle: ["🍁", "🍂", "✨"],
    glit: ["🍁", "✨", "🍂", "🌰", "✨", "🍁"],
    superFx: ["🎃", "🍁", "🍂", "🌻", "🍎", "🌰", "🌈"],
    confetti: ["🍂", "🍁", "🎃", "🌰", "🍎", "🌻"],
    done: ["#ffb347", "#ff7f50", "#ffd166", "#f4a261", "#c9e265", "#ff9f68", "#ffcf70", "#e9c46a"]
  },
  cookie: {
    cheers: ["Nom nom!", "Yum yum yum!", "Cookie crunch!", "COOKIE MONSTER!"],
    title: "🍪 Cookie Blends", item: "🍪", one: "cookie", many: "cookies", trophy: "🍪",
    burst: ["🍪", "✨", "🥛"],
    sparkle: ["✨", "🍪", "⭐"],
    glit: ["✨", "🍪", "✨", "⭐", "✨", "🍪"],
    superFx: ["🍪", "🧁", "🍩", "🥛", "🎉", "🌈", "✨"],
    confetti: ["🍪", "🥛", "🧁", "🍩", "✨", "🎉"],
    done: ["#ffd6a5", "#ffadad", "#caffbf", "#9bf6ff", "#fdffb6", "#ffc6ff", "#f6bd60", "#a0e7e5"]
  },
  burger: {
    cheers: ["Yummy!", "Extra cheese!", "Burger-licious!", "MEGA BURGER!"],
    title: "🍔 Burger Blends", item: "🍔", one: "burger", many: "burgers", trophy: "🍔",
    burst: ["🍔", "🍟", "⭐"],
    sparkle: ["🍟", "✨", "🍅"],
    glit: ["✨", "🍟", "✨", "🧀", "✨", "🍅"],
    superFx: ["🍔", "🍟", "🥤", "🧀", "🍅", "🌭", "🎉"],
    confetti: ["🍔", "🍟", "🥤", "🧀", "🍅", "🎉"],
    done: ["#ffd23f", "#ff6b6b", "#7cd67c", "#6ec6ff", "#ffa94d", "#ff9ff3", "#f9f871", "#4ecdc4"]
  },
  mushroom: {
    cheers: ["Boing!", "Mush-room for more!", "Fun-gi time!", "MUSHROOM MAGIC!"],
    title: "🍄 Mushroom Blends", item: "🍄", one: "mushroom", many: "mushrooms", trophy: "🍄",
    burst: ["🍄", "🌿", "✨"],
    sparkle: ["🌿", "✨", "🍃"],
    glit: ["✨", "🍃", "✨", "🌸", "✨", "🐞"],
    superFx: ["🍄", "🌈", "🌿", "🐞", "🌸", "🍃", "✨"],
    confetti: ["🍄", "🌿", "🍃", "🌸", "🐞", "✨"],
    done: ["#b9fbc0", "#ffadad", "#fdffb6", "#a0c4ff", "#ffd6a5", "#caffbf", "#ffc6ff", "#98f5e1"]
  }
  ,
  banana: {
    title: "🍌 Banana Blends", item: "🍌", one: "banana", many: "bananas", trophy: "🍌",
    cheers: ["Bananas!", "Peel-tastic!", "Going bananas!", "TOP BANANA!"],
    burst: ["🍌", "💛", "⭐"],
    sparkle: ["🍌", "✨", "💛"],
    glit: ["✨", "🍌", "✨", "💛", "✨", "🍌"],
    superFx: ["🍌", "🐵", "🌴", "💛", "🎉", "🥥", "✨"],
    confetti: ["🍌", "🌴", "🥥", "💛", "🐵", "🎉"],
    done: ["#fff176", "#ffd54f", "#b9f6ca", "#ffab91", "#80d8ff", "#ea80fc", "#ccff90", "#ffe57f"]
  },
  rainbow: {
    title: "🌈 Rainbow Blends", item: "🌈", one: "rainbow", many: "rainbows", trophy: "🦄",
    cheers: ["Woo-hoo!", "Over the rainbow!", "Colour blast!", "UNICORN MAGIC!"],
    burst: ["🌈", "⭐", "☁️"],
    sparkle: ["✨", "🌈", "💖"],
    glit: ["✨", "🌈", "✨", "⭐", "✨", "💖"],
    superFx: ["🌈", "🦄", "☁️", "⭐", "💖", "🎉", "✨"],
    confetti: ["🌈", "🦄", "☁️", "⭐", "💖", "✨"],
    done: ["#ff5a5a", "#ff9a1f", "#ffd60a", "#3ee07a", "#3cb4ff", "#b07cff", "#ff5fa2", "#1fe0c4"]
  },
  monkey: {
    title: "🐵 Monkey Blends", item: "🐵", one: "monkey", many: "monkeys", trophy: "🐵",
    cheers: ["Ooh ooh!", "Ooh ooh aah aah!", "Monkey business!", "KING OF THE JUNGLE!"],
    burst: ["🐵", "🍌", "🌴"],
    sparkle: ["🍌", "✨", "🌿"],
    glit: ["🍌", "✨", "🌿", "✨", "🍌", "✨"],
    superFx: ["🐵", "🙈", "🙉", "🙊", "🍌", "🌴", "🎉"],
    confetti: ["🐵", "🍌", "🌴", "🙈", "🥥", "🌿"],
    done: ["#c5e1a5", "#ffe082", "#ffcc80", "#80deea", "#f48fb1", "#b39ddb", "#a5d6a7", "#fff59d"]
  },
  pig: {
    title: "🐷 Pig Blends", item: "🐷", one: "piggy", many: "piggies", trophy: "🐷",
    cheers: ["Oink!", "Oink oink!", "Snort snort hooray!", "OINK-TASTIC!"],
    burst: ["🐷", "💖", "🐽"],
    sparkle: ["💖", "✨", "🐽"],
    glit: ["✨", "🐽", "✨", "💖", "✨", "🐽"],
    superFx: ["🐷", "🐽", "💖", "🌸", "🎉", "🍎", "✨"],
    confetti: ["🐷", "🐽", "💖", "🌸", "🍎", "🎉"],
    done: ["#ffb6c1", "#ff9ecb", "#ffd1dc", "#b5f5c8", "#a9def9", "#fff3a0", "#ffc3a0", "#e4c1f9"]
  }
});
// =====================================================
// 🎨 10 MORE THEMES
// =====================================================
Object.assign(themes, {
  turtle: {
    cheers: ["Slow and steady!", "Turtle power!", "Shell yeah!", "TURTLE TIME!"],
    title: "🐢 Turtle Blends", item: "🐢", one: "turtle", many: "turtles", trophy: "🌊",
    burst: ["🐢", "🌊", "🌿"],
    sparkle: ["🌊", "✨", "🐢"],
    glit: ["✨", "🌊", "✨", "🐢", "✨", "🌿"],
    superFx: ["🐢", "🌊", "🌿", "🐚", "🌴", "🎉", "✨"],
    confetti: ["🐢", "🌊", "🌿", "🐚", "🌴", "✨"],
    done: ["#bce0bd", "#d6edd7", "#ffe8a1", "#fff1c7", "#a0e6ef", "#c6f0f6", "#d4e8bc", "#e5f2d6"]
  },
  giraffe: {
    cheers: ["So tall!", "Reach for it!", "Neck and neck!", "GIRAFFE GLORY!"],
    title: "🦒 Giraffe Blends", item: "🦒", one: "giraffe", many: "giraffes", trophy: "🌳",
    burst: ["🦒", "🌳", "🍃"],
    sparkle: ["🍃", "✨", "🦒"],
    glit: ["✨", "🍃", "✨", "🦒", "✨", "🌳"],
    superFx: ["🦒", "🌳", "🍃", "🌼", "☀️", "🎉", "✨"],
    confetti: ["🦒", "🌳", "🍃", "🌼", "☀️", "✨"],
    done: ["#ffe8ba", "#fff1d6", "#d6ecb8", "#e6f4d4", "#ffd9a0", "#ffe8c6", "#fff6c4", "#fffadb"]
  },
  elephant: {
    cheers: ["Trumpet time!", "Big splash!", "Never forgets!", "ELEPHANT PARADE!"],
    title: "🐘 Elephant Blends", item: "🐘", one: "elephant", many: "elephants", trophy: "🥜",
    burst: ["🐘", "💦", "🥜"],
    sparkle: ["💦", "✨", "🐘"],
    glit: ["✨", "💦", "✨", "🐘", "✨", "🥜"],
    superFx: ["🐘", "💦", "🥜", "🌴", "🎈", "🎉", "✨"],
    confetti: ["🐘", "💦", "🥜", "🌴", "🎈", "✨"],
    done: ["#c4ced4", "#dbe2e5", "#faccdc", "#fce0ea", "#dbe2e5", "#e9edef", "#c6ecfd", "#ddf3fe"]
  },
  whale: {
    cheers: ["Splash!", "Whale done!", "Dive in!", "WHALE OF A TIME!"],
    title: "🐳 Whale Blends", item: "🐳", one: "whale", many: "whales", trophy: "🌊",
    burst: ["🐳", "🌊", "💦"],
    sparkle: ["💦", "✨", "🐳"],
    glit: ["✨", "💦", "✨", "🐳", "✨", "🌊"],
    superFx: ["🐳", "🌊", "💦", "🐚", "🫧", "🎉", "✨"],
    confetti: ["🐳", "🌊", "💦", "🐚", "🫧", "✨"],
    done: ["#acd7fa", "#cde7fc", "#a0e6ef", "#c6f0f6", "#c6b6e4", "#ddd3ef", "#e8f8fe", "#f2faff"]
  },
  helicopter: {
    cheers: ["Up, up and away!", "Whirly whirly!", "Chop chop!", "HELICOPTER HERO!"],
    title: "🚁 Helicopter Blends", item: "🚁", one: "helicopter", many: "helicopters", trophy: "🏅",
    burst: ["🚁", "☁️", "✨"],
    sparkle: ["☁️", "✨", "🚁"],
    glit: ["✨", "☁️", "✨", "🚁", "✨", "🏅"],
    superFx: ["🚁", "☁️", "🏅", "🌈", "🎈", "🎉", "✨"],
    confetti: ["🚁", "☁️", "🏅", "🌈", "🎈", "✨"],
    done: ["#ffdadd", "#ffe8eb", "#c6ecfd", "#ddf3fe", "#fff8b6", "#fffad3", "#e8e8e8", "#f1f1f1"]
  },
  train: {
    cheers: ["Choo choo!", "All aboard!", "Toot toot!", "FULL STEAM AHEAD!"],
    title: "🚂 Choo Choo Train Blends", item: "🚂", one: "train", many: "trains", trophy: "🎫",
    burst: ["🚂", "💨", "⭐"],
    sparkle: ["💨", "✨", "🚂"],
    glit: ["✨", "💨", "✨", "🚂", "✨", "🎫"],
    superFx: ["🚂", "💨", "🎫", "🚉", "🌈", "🎉", "✨"],
    confetti: ["🚂", "💨", "🎫", "🚉", "🌈", "✨"],
    done: ["#cce6fc", "#e0f0fd", "#ffe8a1", "#fff1c7", "#ffdadd", "#ffe8eb", "#d6ecd6", "#e6f4e7"]
  },
  carrot: {
    cheers: ["Crunch!", "Yum yum!", "Eat your veggies!", "CARROT CRUNCH!"],
    title: "🥕 Carrot Blends", item: "🥕", one: "carrot", many: "carrots", trophy: "🐰",
    burst: ["🥕", "🌱", "✨"],
    sparkle: ["🌱", "✨", "🥕"],
    glit: ["✨", "🥕", "✨", "🌱", "✨", "🥕"],
    superFx: ["🥕", "🌱", "🐰", "🌻", "🥬", "🎉", "✨"],
    confetti: ["🥕", "🌱", "🐰", "🌻", "🥬", "✨"],
    done: ["#ffd9a0", "#ffe8c6", "#d4e8bc", "#e5f2d6", "#ffe8c5", "#fff1dc", "#bce0bd", "#d6edd7"]
  },
  peach: {
    cheers: ["Peachy!", "Sweet and juicy!", "Just peachy!", "PEACH PERFECT!"],
    title: "🍑 Peach Blends", item: "🍑", one: "peach", many: "peaches", trophy: "🌸",
    burst: ["🍑", "🌸", "✨"],
    sparkle: ["🌸", "✨", "🍑"],
    glit: ["✨", "🌸", "✨", "🍑", "✨", "🍃"],
    superFx: ["🍑", "🌸", "🍃", "🍯", "🎀", "🎉", "✨"],
    confetti: ["🍑", "🌸", "🍃", "🍯", "🎀", "✨"],
    done: ["#ffd9cd", "#ffe8e1", "#ffe8c5", "#fff1dc", "#faccdc", "#fce0ea", "#e5f2d6", "#eff7e6"]
  },
  kite: {
    cheers: ["Fly high!", "Catch the wind!", "Whoosh!", "KITE FLIGHT!"],
    title: "🪁 Kite Blends", item: "🪁", one: "kite", many: "kites", trophy: "🌈",
    burst: ["🪁", "☁️", "🌈"],
    sparkle: ["☁️", "✨", "🪁"],
    glit: ["✨", "☁️", "✨", "🪁", "✨", "🌈"],
    superFx: ["🪁", "☁️", "🌈", "🌬️", "🎈", "🎉", "✨"],
    confetti: ["🪁", "☁️", "🌈", "🌬️", "🎈", "✨"],
    done: ["#c6ecfd", "#ddf3fe", "#fff8b6", "#fffad3", "#ffdadd", "#ffe8eb", "#d6ecd6", "#e6f4e7"]
  },
  ladybug: {
    cheers: ["Lucky spots!", "Bug-tastic!", "Spot on!", "LADYBUG LUCK!"],
    title: "🐞 Ladybug Blends", item: "🐞", one: "ladybug", many: "ladybugs", trophy: "🌿",
    burst: ["🐞", "🌿", "✨"],
    sparkle: ["🌿", "✨", "🐞"],
    glit: ["✨", "🌿", "✨", "🐞", "✨", "🍀"],
    superFx: ["🐞", "🌿", "🍀", "🌼", "🦋", "🎉", "✨"],
    confetti: ["🐞", "🌿", "🍀", "🌼", "🦋", "✨"],
    done: ["#ffdadd", "#ffe8eb", "#d6ecd6", "#e6f4e7", "#fffad3", "#fffce4", "#e8e8e8", "#f1f1f1"]
  }
});
// =====================================================
// 🤪 10 FUNNY THINGS TO COLLECT
// =====================================================
Object.assign(themes, {
  sock: {
    cheers: ["Phew!", "Stinky but yummy!", "Sock-tacular!", "SOCK COLLECTOR!"],
    title: "🧦 Smelly Sock Blends", item: "🧦", one: "sock", many: "socks", trophy: "🏆",
    burst: ["🧦", "💨", "🤢"],
    sparkle: ["💨", "✨", "🧦"],
    glit: ["✨", "💨", "✨", "🧦", "✨", "💨"],
    superFx: ["🧦", "💨", "🤢", "👟", "🧺", "🎉", "✨"],
    confetti: ["🧦", "💨", "🤢", "👟", "🧺", "✨"],
    done: ["#e8ceed", "#f2e2f4", "#fff8b6", "#fffad3", "#c5f0f5", "#dcf6f9", "#d4e8bc", "#e5f2d6"]
  },
  pickle: {
    cheers: ["Sour power!", "Pickle party!", "Dill-icious!", "PICKLE KING!"],
    title: "🥒 Pickle Blends", item: "🥒", one: "pickle", many: "pickles", trophy: "🥇",
    burst: ["🥒", "🫙", "💚"],
    sparkle: ["💚", "✨", "🥒"],
    glit: ["✨", "🥒", "✨", "🫙", "✨", "🥒"],
    superFx: ["🥒", "🫙", "💚", "🧂", "🥪", "🎉", "✨"],
    confetti: ["🥒", "🫙", "💚", "🧂", "🥪", "✨"],
    done: ["#e5f2d6", "#eff7e6", "#fffad3", "#fffce4", "#d6ecd6", "#e6f4e7", "#c5e7e4", "#dcf1ef"]
  },
  potato: {
    cheers: ["Spud-tacular!", "Mash it up!", "Hot potato!", "POTATO PARTY!"],
    title: "🥔 Couch Potato Blends", item: "🥔", one: "potato", many: "potatoes", trophy: "🍟",
    burst: ["🥔", "🍟", "✨"],
    sparkle: ["🍟", "✨", "🥔"],
    glit: ["✨", "🥔", "✨", "🍟", "✨", "🥔"],
    superFx: ["🥔", "🍟", "🧈", "🧂", "🥣", "🎉", "✨"],
    confetti: ["🥔", "🍟", "🧈", "🧂", "🥣", "✨"],
    done: ["#f3e5c7", "#f8efdd", "#ffe8c5", "#fff1dc", "#fff6d3", "#fffae4", "#e1d9d6", "#ede8e6"]
  },
  hotdog: {
    cheers: ["Hot diggity dog!", "Wiener winner!", "Bun-derful!", "HOT DOG HERO!"],
    title: "🌭 Hot Dog Blends", item: "🌭", one: "hot dog", many: "hot dogs", trophy: "🥇",
    burst: ["🌭", "🌶️", "💛"],
    sparkle: ["💛", "✨", "🌭"],
    glit: ["✨", "🌭", "✨", "💛", "✨", "🌭"],
    superFx: ["🌭", "🌶️", "💛", "🍅", "🥤", "🎉", "✨"],
    confetti: ["🌭", "🌶️", "💛", "🍅", "🥤", "✨"],
    done: ["#ffe2be", "#ffeed8", "#ffdadd", "#ffe8eb", "#fff8b6", "#fffad3", "#ffe8c5", "#fff1dc"]
  },
  egg: {
    cheers: ["Egg-cellent!", "Crack it up!", "Sunny side up!", "EGG-STRAORDINARY!"],
    title: "🥚 Egg Blends", item: "🥚", one: "egg", many: "eggs", trophy: "🍳",
    burst: ["🥚", "🍳", "💛"],
    sparkle: ["💛", "✨", "🥚"],
    glit: ["✨", "🥚", "✨", "🍳", "✨", "🥚"],
    superFx: ["🥚", "🍳", "💛", "🥓", "🍞", "🎉", "✨"],
    confetti: ["🥚", "🍳", "💛", "🥓", "🍞", "✨"],
    done: ["#fff6c4", "#fffadb", "#ffe8c5", "#fff1dc", "#eef8ee", "#f5faf5", "#fffeed", "#fffef4"]
  },
  duck: {
    cheers: ["Quack quack!", "Splish splash!", "Duck-tastic!", "DUCK PARADE!"],
    title: "🦆 Rubber Duck Blends", item: "🦆", one: "duck", many: "ducks", trophy: "🛁",
    burst: ["🦆", "🫧", "💛"],
    sparkle: ["🫧", "✨", "🦆"],
    glit: ["✨", "🫧", "✨", "🦆", "✨", "🫧"],
    superFx: ["🦆", "🫧", "🛁", "💛", "🐥", "🎉", "✨"],
    confetti: ["🦆", "🫧", "🛁", "💛", "🐥", "✨"],
    done: ["#fff8b6", "#fffad3", "#c6ecfd", "#ddf3fe", "#ffe8c5", "#fff1dc", "#d6ecd6", "#e6f4e7"]
  },
  broccoli: {
    cheers: ["Tiny trees!", "Eat your greens!", "Broc-star!", "BROCCOLI BOSS!"],
    title: "🥦 Broccoli Blends", item: "🥦", one: "broccoli", many: "broccolis", trophy: "🌳",
    burst: ["🥦", "🌳", "💚"],
    sparkle: ["💚", "✨", "🥦"],
    glit: ["✨", "🥦", "✨", "🌳", "✨", "🥦"],
    superFx: ["🥦", "🌳", "💚", "🥗", "🥕", "🎉", "✨"],
    confetti: ["🥦", "🌳", "💚", "🥗", "🥕", "✨"],
    done: ["#d6ecd6", "#e6f4e7", "#e5f2d6", "#eff7e6", "#fffad3", "#fffce4", "#c5e7e4", "#dcf1ef"]
  },
  snail: {
    cheers: ["Slow and slimy!", "Snail mail!", "Sluggish but sweet!", "SNAIL RACE!"],
    title: "🐌 Slow Snail Blends", item: "🐌", one: "snail", many: "snails", trophy: "🏁",
    burst: ["🐌", "🌿", "💦"],
    sparkle: ["💦", "✨", "🐌"],
    glit: ["✨", "🐌", "✨", "🌿", "✨", "🐌"],
    superFx: ["🐌", "🌿", "💦", "🍄", "🌧️", "🎉", "✨"],
    confetti: ["🐌", "🌿", "💦", "🍄", "🌧️", "✨"],
    done: ["#e1d9d6", "#ede8e6", "#d6ecd6", "#e6f4e7", "#ffe8c5", "#fff1dc", "#c6ecfd", "#ddf3fe"]
  },
  chicken: {
    cheers: ["Bok bok!", "Cluck cluck!", "Chicken dance!", "CHICKEN PARTY!"],
    title: "🐔 Silly Chicken Blends", item: "🐔", one: "chicken", many: "chickens", trophy: "🥚",
    burst: ["🐔", "🥚", "🪶"],
    sparkle: ["🪶", "✨", "🐔"],
    glit: ["✨", "🐔", "✨", "🥚", "✨", "🐔"],
    superFx: ["🐔", "🥚", "🪶", "🌾", "🐥", "🎉", "✨"],
    confetti: ["🐔", "🥚", "🪶", "🌾", "🐥", "✨"],
    done: ["#ffdadd", "#ffe8eb", "#fffad3", "#fffce4", "#ffe8c5", "#fff1dc", "#f8f8f8", "#fafafa"]
  },
  spaghetti: {
    cheers: ["Slurp!", "Noodle-licious!", "Pasta party!", "SPAGHETTI KING!"],
    title: "🍝 Spaghetti Blends", item: "🍝", one: "spaghetti", many: "spaghettis", trophy: "🧀",
    burst: ["🍝", "🍅", "🧀"],
    sparkle: ["🍅", "✨", "🍝"],
    glit: ["✨", "🍝", "✨", "🧀", "✨", "🍅"],
    superFx: ["🍝", "🍅", "🧀", "🥖", "🍷", "🎉", "✨"],
    confetti: ["🍝", "🍅", "🧀", "🥖", "🌿", "✨"],
    done: ["#ffe8c5", "#fff1dc", "#fff8b6", "#fffad3", "#ffdadd", "#ffe8eb", "#d6ecd6", "#e6f4e7"]
  },
  sheep: {
    cheers: ["Baa-rilliant!", "Fluffy fun!", "Counting sheep!", "SHEEP PARTY!"],
    title: "🐑 Fluffy Sheep Blends", item: "🐑", one: "sheep", many: "sheep", trophy: "🌾",
    burst: ["🐑", "☁️", "🌾"],
    sparkle: ["🌾", "✨", "🐑"],
    glit: ["✨", "🐑", "✨", "☁️", "✨", "🌾"],
    superFx: ["🐑", "☁️", "🌾", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🐑", "☁️", "🌾", "🎈", "🎊", "✨"],
    done: ["#eaf5fe", "#f2f9fe", "#eef8ee", "#f5faf5", "#fffad3", "#fffce4", "#f6ecf8", "#faf3fa"]
  },
  crab: {
    cheers: ["Snip snap!", "Crab dance!", "Pinch me!", "CRAB PARTY!"],
    title: "🦀 Silly Crab Blends", item: "🦀", one: "crab", many: "crabs", trophy: "🐚",
    burst: ["🦀", "🐚", "🌊"],
    sparkle: ["🌊", "✨", "🦀"],
    glit: ["✨", "🦀", "✨", "🐚", "✨", "🌊"],
    superFx: ["🦀", "🐚", "🌊", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🦀", "🐚", "🌊", "🎈", "🎊", "✨"],
    done: ["#ffdadd", "#ffe8eb", "#fff6e8", "#fffaf1", "#c6ecfd", "#ddf3fe", "#ffe8c5", "#fff1dc"]
  },
  pretzel: {
    cheers: ["Twist and shout!", "Salty snack!", "Knot bad!", "PRETZEL KING!"],
    title: "🥨 Twisty Pretzel Blends", item: "🥨", one: "pretzel", many: "pretzels", trophy: "🧂",
    burst: ["🥨", "🧂", "🥨"],
    sparkle: ["🥨", "✨", "🥨"],
    glit: ["✨", "🥨", "✨", "🧂", "✨", "🥨"],
    superFx: ["🥨", "🧂", "🥨", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🥨", "🧂", "🥨", "🎈", "🎊", "✨"],
    done: ["#ffe8c5", "#fff1dc", "#e1d9d6", "#ede8e6", "#fffad3", "#fffce4", "#fff1c6", "#fff6dd"]
  },
  cow: {
    cheers: ["Moo-velous!", "Moo-ve it!", "Udderly great!", "COW PARTY!"],
    title: "🐮 Moo Cow Blends", item: "🐮", one: "cow", many: "cows", trophy: "🥛",
    burst: ["🐮", "🥛", "🌾"],
    sparkle: ["🌾", "✨", "🐮"],
    glit: ["✨", "🐮", "✨", "🥛", "✨", "🌾"],
    superFx: ["🐮", "🥛", "🌾", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🐮", "🥛", "🌾", "🎈", "🎊", "✨"],
    done: ["#eef8ee", "#f5faf5", "#fffad3", "#fffce4", "#eaf5fe", "#f2f9fe", "#f8f8f8", "#fafafa"]
  },
  parrot: {
    cheers: ["Squawk!", "Polly wants more!", "Chatterbox!", "PARROT PARTY!"],
    title: "🦜 Chatty Parrot Blends", item: "🦜", one: "parrot", many: "parrots", trophy: "🥭",
    burst: ["🦜", "🪶", "🌴"],
    sparkle: ["🌴", "✨", "🦜"],
    glit: ["✨", "🦜", "✨", "🪶", "✨", "🌴"],
    superFx: ["🦜", "🪶", "🌴", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🦜", "🪶", "🌴", "🎈", "🎊", "✨"],
    done: ["#d6ecd6", "#e6f4e7", "#fff8b6", "#fffad3", "#ffd9cd", "#ffe8e1", "#c5f0f5", "#dcf6f9"]
  },
  pancake: {
    cheers: ["Flip it!", "Stack attack!", "Syrup time!", "PANCAKE PARTY!"],
    title: "🥞 Pancake Blends", item: "🥞", one: "pancake", many: "pancakes", trophy: "🍯",
    burst: ["🥞", "🍯", "🧈"],
    sparkle: ["🧈", "✨", "🥞"],
    glit: ["✨", "🥞", "✨", "🍯", "✨", "🧈"],
    superFx: ["🥞", "🍯", "🧈", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🥞", "🍯", "🧈", "🎈", "🎊", "✨"],
    done: ["#ffe8c5", "#fff1dc", "#fff6d3", "#fffae4", "#ffd9cd", "#ffe8e1", "#faccdc", "#fce0ea"]
  },
  sloth: {
    cheers: ["So slooow!", "Hang in there!", "Sleepy fun!", "SLOTH PARTY!"],
    title: "🦥 Sleepy Sloth Blends", item: "🦥", one: "sloth", many: "sloths", trophy: "🌿",
    burst: ["🦥", "🌿", "💤"],
    sparkle: ["💤", "✨", "🦥"],
    glit: ["✨", "🦥", "✨", "🌿", "✨", "💤"],
    superFx: ["🦥", "🌿", "💤", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🦥", "🌿", "💤", "🎈", "🎊", "✨"],
    done: ["#e5f2d6", "#eff7e6", "#e1d9d6", "#ede8e6", "#fffad3", "#fffce4", "#d6ecd6", "#e6f4e7"]
  },
  hedgehog: {
    cheers: ["Prickly fun!", "Roll up!", "Hedgehog hooray!", "SPIKY PARTY!"],
    title: "🦔 Prickly Hedgehog Blends", item: "🦔", one: "hedgehog", many: "hedgehogs", trophy: "🍂",
    burst: ["🦔", "🍂", "🍎"],
    sparkle: ["🍎", "✨", "🦔"],
    glit: ["✨", "🦔", "✨", "🍂", "✨", "🍎"],
    superFx: ["🦔", "🍂", "🍎", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🦔", "🍂", "🍎", "🎈", "🎊", "✨"],
    done: ["#e1d9d6", "#ede8e6", "#ffe8c5", "#fff1dc", "#e5f2d6", "#eff7e6", "#fffad3", "#fffce4"]
  },
  seal: {
    cheers: ["Arf arf!", "Clap clap!", "Seal the deal!", "SEAL PARTY!"],
    title: "🦭 Silly Seal Blends", item: "🦭", one: "seal", many: "seals", trophy: "🐟",
    burst: ["🦭", "🐟", "🌊"],
    sparkle: ["🌊", "✨", "🦭"],
    glit: ["✨", "🦭", "✨", "🐟", "✨", "🌊"],
    superFx: ["🦭", "🐟", "🌊", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🦭", "🐟", "🌊", "🎈", "🎊", "✨"],
    done: ["#cce6fc", "#e0f0fd", "#e8f8fe", "#f2faff", "#fffad3", "#fffce4", "#c5f0f5", "#dcf6f9"]
  },
  onion: {
    cheers: ["Boo-hoo!", "Cry for joy!", "Peel it!", "ONION PARTY!"],
    title: "🧅 Silly Onion Blends", item: "🧅", one: "onion", many: "onions", trophy: "😭",
    burst: ["🧅", "😭", "💧"],
    sparkle: ["💧", "✨", "🧅"],
    glit: ["✨", "🧅", "✨", "😭", "✨", "💧"],
    superFx: ["🧅", "😭", "💧", "🎈", "🎊", "🎉", "✨"],
    confetti: ["🧅", "😭", "💧", "🎈", "🎊", "✨"],
    done: ["#e8ceed", "#f2e2f4", "#faccdc", "#fce0ea", "#fffad3", "#fffce4", "#dcd3ee", "#eae4f5"]
  }
});
let theme = themes.coins;   // always starts as Coins
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

const teamName = t => teamColor[t] + " Team";

// =====================================================
// SETUP
// =====================================================
const params = new URLSearchParams(window.location.search);
const setParam = (params.get("sets") || params.get("set") || "").trim();
let chosen = setParam.toLowerCase() === "all"
  ? Object.keys(wordSets)                                   // ?sets=all → every sound
  : setParam.split(",").filter(k => wordSets[k]);
if (!chosen.length) chosen = Object.keys(wordSets); // fallback: everything

function parseWord(str) {
  const parts = str.trim().split(/\s+/);
  const text = parts.map(p => p.replace("_", "")).join("");
  const sounds = parts.filter(p => !p.startsWith("_")).length;
  return { text, parts, sounds };
}

// 💰 reward: 5+ sounds = 7 coins, otherwise a surprise 1–6
// ⚖️ FAIR-PLAY RULES
const MAX_GAP = 8;     // nobody may ever trail by more than 8 points
const HELP_GAP = 6;    // trailing by 6 or more → much better dice

const otherTeam = t => (t === "t1" ? "t2" : "t1");
const gapFor = t => scores[t] - scores[otherTeam(t)];   // + = ahead, − = behind

// 🌟 a Super Word (5+ sounds) is worth 7 — but ONLY for the team that is behind
const superFor = (w, t) => w.sounds >= 5 && gapFor(t) < 0;

function pickWeighted(weights) {          // weights[0] is the chance of rolling 1, …
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r < 0) return i + 1;
  }
  return weights.length;
}

function rewardFor(w, t) {
  const gap = gapFor(t);
  if (superFor(w, t)) return 7;
  // the team in front (or tied) can't stretch the lead past 8
  if (gap >= 0) return 1 + Math.floor(Math.random() * Math.max(1, Math.min(6, MAX_GAP - gap)));
  // the team behind: big rolls (4, 5, 6) get much more likely the further back they are
  const behind = -gap;
  if (behind >= MAX_GAP) return pickWeighted([0, 0, 0, 1, 1, 1]);      // 100 % big
  if (behind === HELP_GAP + 1) return pickWeighted([1, 1, 1, 5, 5, 5]); // ~83 % big
  if (behind >= HELP_GAP) return pickWeighted([1, 1, 1, 3, 3, 3]);       // 75 % big
  return 1 + Math.floor(Math.random() * 6);                              // normal 1–6
}

function buildDeck() {
  const seen = new Set();
  const list = [];
  chosen.forEach(key => wordSets[key].forEach(s => {
    const w = parseWord(s);
    if (!seen.has(w.text)) { seen.add(w.text); list.push(w); }
  }));
  return shuffle(list);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// =====================================================
// STATE
// =====================================================
let deck, idx, tried, completed, currentTeam, scores, spinning, spinReady;

function resetState() {
  deck = buildDeck();
  idx = -1;
  tried = new Set();       // words already shown to a player
  completed = new Map();   // word -> { coins, color }
  currentTeam = "t1";
  scores = { t1: 0, t2: 0 };
  spinning = false;
  spinReady = true;        // spin is only active again after the word is marked
}

// =====================================================
// ELEMENTS
// =====================================================
const $ = id => document.getElementById(id);
const wordBox = $("wordBox"), wordInner = $("wordInner"), spinBtn = $("spinBtn"), spinWrap = $("spinWrap");

// =====================================================
// SOUNDS (no files needed)
// =====================================================
let actx = null;
function tone(freq, dur = 0.08, type = "sine", vol = 0.12, delay = 0) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime + delay;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  } catch (e) {}
}
const sTick    = () => tone(900 + Math.random() * 300, 0.04, "square", 0.05);
const sLand    = () => { tone(660, 0.12, "triangle", 0.15); tone(990, 0.2, "triangle", 0.12, 0.1); };
const sSparkle = () => [1400, 1800, 2200].forEach((f, i) => tone(f, 0.1, "sine", 0.06, i * 0.05));
const sWin     = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, "triangle", 0.14, i * 0.09));
const sFanfare = () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i === 6 ? 0.5 : 0.18, "triangle", 0.15, i * 0.11));
const sNo      = () => tone(180, 0.15, "sawtooth", 0.06);

// =====================================================
// RENDER WORD (dot under each sound)
// =====================================================
function isVowelSound(p) {
  return /[aeiou]/.test(p) && p !== "qu";
}

function baseSize() {
  // word size grows with the box
  return Math.max(36, Math.min(wordBox.clientHeight * 0.42, 170));
}

function renderWord(w) {
  wordInner.className = "";
  wordInner.innerHTML = "";
  w.parts.forEach(p => {
    const span = document.createElement("span");
    span.className = "snd";
    if (p.startsWith("_")) {
      span.textContent = p.slice(1);
      span.classList.add("silent");
    } else {
      span.textContent = p;
      if (p.length > 1) span.classList.add("multi");
      if (isVowelSound(p)) span.classList.add("vowel");
    }
    wordInner.appendChild(span);
  });
  fitWord();
}

function fitWord() {
  let size = baseSize();
  wordInner.style.fontSize = size + "px";
  const max = wordBox.clientWidth - 40;
  while (wordInner.scrollWidth > max && size > 24) {
    size -= 3;
    wordInner.style.fontSize = size + "px";
  }
}

function renderPlaceholder(text) {
  clearWordHint();
  wordInner.className = "placeholder";
  wordInner.style.fontSize = Math.max(26, baseSize() * 0.45) + "px";
  wordInner.textContent = text;
}

function rewardWords(n) {
  if (n >= 7) return "Super star!";
  if (n >= 5) return "Amazing!";
  if (n >= 3) return "Wow!";
  return "Good job!";
}

function renderReward(w, coins) {
  wordInner.className = "reward";
  wordInner.style.fontSize = Math.max(18, baseSize() * 0.3) + "px";
  const bags = Array.from({ length: coins }, (_, i) =>
    `<span style="animation-delay:${(i * 0.12).toFixed(2)}s">${theme.item}</span>`).join("");
  wordInner.innerHTML =
    `<span class="wow">${theme.cheers ? theme.cheers[coins >= 7 ? 3 : coins >= 5 ? 2 : coins >= 3 ? 1 : 0] : rewardWords(coins)} You got <span class="num">${coins}</span> ${coins > 1 ? theme.many : theme.one}! 🎉</span>` +
    `<span class="bags">${bags}</span>`;
  // shrink to fit the box
  let size = parseFloat(wordInner.style.fontSize);
  const fits = () => [...wordInner.children].every(el => el.scrollWidth <= wordBox.clientWidth - 30) &&
                     wordInner.scrollHeight <= wordBox.clientHeight - 10;
  while (!fits() && size > 10) {
    size -= 1;
    wordInner.style.fontSize = size + "px";
  }
}

function restart(el, cls) {
  el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
}

const isSuper = w => superFor(w, currentTeam);

// show "Super Word!" only while a word is on screen AND this team is behind
function refreshSuperTag() {
  let on = false;
  if (idx >= 0 && deck && deck[idx] && !completed.has(deck[idx].text)) {
    const plainWord = !["placeholder", "dice", "reward"].some(c => wordInner.classList.contains(c));
    on = plainWord && isSuper(deck[idx]);
  }
  $("superTag").classList.toggle("show", on);
}

// show the word at deck[i] as the current word (always the word, never the coins)
// 👇🏻 if nobody taps the word for 6 seconds, a hand hovers over the word box
let wordHintTimer = null, wordHintEl = null;
function placeWordHint() {
  if (!wordHintEl) return;
  const r = wordBox.getBoundingClientRect();
  wordHintEl.style.left = (r.left + r.width / 2) + "px";
  wordHintEl.style.top = Math.max(50, r.top) + "px";
}
function clearWordHint() {
  clearTimeout(wordHintTimer);
  wordHintTimer = null;
  if (wordHintEl) { wordHintEl.remove(); wordHintEl = null; }
}
function armWordHint() {
  clearWordHint();
  wordHintTimer = setTimeout(() => {
    if (idx < 0 || !deck[idx] || completed.has(deck[idx].text) || spinning) return;
    if (["placeholder", "dice", "reward"].some(c => wordInner.classList.contains(c))) return;
    wordHintEl = document.createElement("div");
    wordHintEl.className = "word-hint";
    wordHintEl.textContent = "👇🏻";
    $("fxLayer").appendChild(wordHintEl);
    placeWordHint();
  }, 6000);
}
window.addEventListener("resize", placeWordHint);
window.addEventListener("scroll", placeWordHint, true);

function showWord(i) {
  planKey = null;
  idx = i;
  const w = deck[idx];
  tried.add(w.text);
  wordBox.classList.remove("done", "super");
  renderWord(w);
  refreshSuperTag();
  armWordHint();
  updateInfo();
  if (peekOpen) refreshPeek();
}

// next / previous word that hasn't been read yet
function stepWord(dir) {
  const n = deck.length;
  for (let k = 1; k <= n; k++) {
    const i = ((idx < 0 ? (dir > 0 ? -1 : 0) : idx) + dir * k + n * 2) % n;
    if (!completed.has(deck[i].text) && i !== idx) return i;
  }
  return -1;
}

// =====================================================
// TEAMS / UI
// =====================================================
function applyColors() {
  ["t1", "t2"].forEach((t, n) => {
    const [c, d, txt] = teamColors[teamColor[t]];
    [$("team-" + t), $("pick" + (n + 1)), $("bar-" + t)].forEach(el => {
      el.style.setProperty("--team", c);
      el.style.setProperty("--team-dark", d);
      el.style.setProperty("--team-text", txt);
    });
    $("name-" + t).textContent = teamName(t);
  });
  if (scores) updateBars();
}

function fillDropdowns() {
  ["t1", "t2"].forEach((t, n) => {
    const sel = $("color" + (n + 1));
    const other = teamColor[t === "t1" ? "t2" : "t1"];
    sel.innerHTML = Object.keys(teamColors)
      .map(name => `<option value="${name}" ${name === teamColor[t] ? "selected" : ""} ${name === other ? "disabled" : ""}>${name}</option>`)
      .join("");
    sel.onchange = () => { teamColor[t] = sel.value; fillDropdowns(); applyColors(); };
    // 🎨 the button shows the colour itself (kids can't read the colour word)
    const sw = $("swatch" + (n + 1));
    const [c, d] = teamColors[teamColor[t]];
    sw.style.setProperty("--sw", c);
    sw.style.setProperty("--sw-dark", d);
    sw.title = teamColor[t];
    sw.setAttribute("aria-label", "Team " + (n + 1) + " colour: " + teamColor[t]);
  });
}

// 🎨 colour picker: a row of coloured blocks (no words needed)
const colorPop = $("colorPop");
let popTeam = null;
function closeColorPop() { colorPop.hidden = true; popTeam = null; }
function openColorPop(t, btn) {
  if (popTeam === t && !colorPop.hidden) { closeColorPop(); return; }
  popTeam = t;
  const other = teamColor[t === "t1" ? "t2" : "t1"];
  colorPop.innerHTML = "";
  Object.keys(teamColors).forEach(name => {
    const [c, d] = teamColors[name];
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sw" + (name === teamColor[t] ? " current" : "") + (name === other ? " taken" : "");
    b.style.setProperty("--sw", c);
    b.style.setProperty("--sw-dark", d);
    b.title = name;
    b.setAttribute("aria-label", name);
    b.disabled = name === other;
    b.textContent = name === teamColor[t] ? "✓" : (name === other ? "✕" : "");
    b.onclick = () => { teamColor[t] = name; fillDropdowns(); applyColors(); closeColorPop(); };
    colorPop.appendChild(b);
  });
  colorPop.hidden = false;
  const r = btn.getBoundingClientRect();
  const w = colorPop.offsetWidth;
  colorPop.style.top = (r.bottom + 8) + "px";
  colorPop.style.left = Math.max(6, Math.min(window.innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + "px";
}
["t1", "t2"].forEach((t, n) => $("swatch" + (n + 1)).addEventListener("click", e => { e.stopPropagation(); openColorPop(t, e.currentTarget); }));
document.addEventListener("click", e => { if (!colorPop.hidden && !colorPop.contains(e.target)) closeColorPop(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeColorPop(); });
window.addEventListener("scroll", closeColorPop, true);
window.addEventListener("resize", closeColorPop);

function updateTeams() {
  ["t1", "t2"].forEach(t => {
    $("team-" + t).classList.toggle("active", t === currentTeam);
    $("score-" + t).textContent = scores[t];
  });
  updateBars();
  refreshSuperTag();
}

// 📊 progress bars: who is winning?  (the leader gets a shiny medal)
let lastLeader = null;   // leader right now (null = tie / nobody yet)
let lastLead = null;     // the last team that was ahead (to spot an overtake)
function updateBars() {
  if (!scores) return;
  const a = scores.t1, b = scores.t2;
  const scale = Math.max(25, Math.max(a, b) * 1.15);   // bar never overflows, leader stays inside
  ["t1", "t2"].forEach(t => {
    const pct = scores[t] > 0 ? Math.max(8, Math.min(100, scores[t] / scale * 100)) : 0;
    $("run-" + t).style.width = pct + "%";
    $("barname-" + t).textContent = teamName(t) + " · " + scores[t];
  });
  const leader = a === b ? null : (a > b ? "t1" : "t2");
  $("bar-t1").classList.toggle("leading", leader === "t1");   // ✨ golden lining on the winning bar
  $("bar-t2").classList.toggle("leading", leader === "t2");
  $("medal-t1").classList.toggle("show", leader === "t1");
  $("medal-t2").classList.toggle("show", leader === "t2");
  $("smedal-t1").classList.toggle("show", leader === "t1");   // 🥇 beside the points too
  $("smedal-t2").classList.toggle("show", leader === "t2");
  if (leader && leader !== lastLeader) {
    if (lastLead && leader !== lastLead) setTimeout(() => overtakeFx(leader), 500);  // 🔥 overtook the other team!
    else setTimeout(() => medalPop(leader, false), 450);                             // first lead / got it back
  }
  lastLeader = leader;
  if (leader) lastLead = leader;
}

// 👑 medal does a big spinning pop
function medalPop(t, big) {
  const medal = $("medal-" + t);
  medal.classList.remove("pop");
  void medal.offsetWidth;
  medal.classList.add("pop");
  setTimeout(() => medal.classList.remove("pop"), 1400);
  const c = centerOf(medal);
  const bits = ["✨", "⭐", "🌟", "💫"];
  const n = big ? 22 : 12;
  for (let i = 0; i < n; i++) {
    const ang = (Math.PI * 2 * i) / n;
    const dist = (big ? 70 : 45) + Math.random() * (big ? 90 : 40);
    particle("sparkle", bits[i % bits.length], c.x, c.y, Math.cos(ang) * dist, Math.sin(ang) * dist, 0.05 + Math.random() * 0.1);
  }
  sSparkle();
}

// ✨ the WHOLE bar glitters + the medal pops: "your team is winning now!"
function overtakeFx(t) {
  const bar = $("bar-" + t);
  bar.classList.remove("glitter");
  void bar.offsetWidth;
  bar.classList.add("glitter");
  setTimeout(() => bar.classList.remove("glitter"), 2500);

  // glitter raining all along the bar
  const bits = ["✨", "⭐", "🌟", "💫", "✨"];
  let rounds = 0;
  const timer = setInterval(() => {
    const r = bar.getBoundingClientRect();
    for (let i = 0; i < 9; i++) {
      const x = r.left + Math.random() * r.width;
      const y = r.top + Math.random() * r.height;
      particle("sparkle", bits[i % bits.length], x, y, (Math.random() - 0.5) * 50, -30 - Math.random() * 60, Math.random() * 0.15);
    }
    if (++rounds >= 8) clearInterval(timer);
  }, 280);

  // medal pop
  medalPop(t, true);

  // "takes the lead!" tag
  const r = bar.getBoundingClientRect();
  const tag = document.createElement("div");
  tag.className = "lead-callout";
  tag.textContent = "👑 " + teamName(t) + " is winning! 👑";
  tag.style.left = (r.left + r.width / 2) + "px";
  tag.style.top = (r.top + r.height / 2) + "px";
  tag.style.setProperty("--team", teamColors[teamColor[t]][0]);
  tag.style.setProperty("--team-dark", teamColors[teamColor[t]][1]);
  $("fxLayer").appendChild(tag);
  setTimeout(() => tag.remove(), 2600);

  [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.18, "triangle", 0.12, i * 0.08));
}

function updateInfo() {
  const left = deck.filter(w => !tried.has(w.text)).length;
  const sounds = chosen.map(k => setLabels[k] || k).join(" · ");
  $("infoLine").textContent = `Sounds: ${sounds}  |  ${left} of ${deck.length} words left to spin · ${completed.size} read`;
}

function setSpinReady(on) {
  spinReady = on;
  spinWrap.classList.toggle("off", !on);
  $("spinHint").classList.toggle("show", on);   // 👇🏻 hovers over SPIN when it's their turn
}

function switchTeam() {
  const next = otherTeam(currentTeam);
  if (gapFor(next) >= MAX_GAP) {
    // the other team is already 8 ahead: the team behind goes again so the gap never grows
    toast("⚖️ Fair play! " + teamName(currentTeam) + " goes again!");
  } else {
    currentTeam = next;
  }
  newRoundPlan();
  updateTeams();
}


// =====================================================
// 🟢 GET IT / MISS / PEEK (moderator buttons for the dice)
// GET IT = the dice lands on 5 or 6, MISS = 2 or 3.
// PEEK shows the number this turn will get. Resets every turn.
// =====================================================
let forceHigh = false, forceLow = false, peekOpen = false;
let planKey = null, planNatural = 0, planHigh = 5, planLow = 2;

function currentPlan() {
  const key = idx + ":" + currentTeam;
  if (planKey !== key) {                       // new word or new team → roll the natural number again
    planKey = key;
    planNatural = rewardFor(deck[idx] || { sounds: 0 }, currentTeam);
  }
  if (forceHigh) return planNatural >= 5 ? planNatural : planHigh;
  if (forceLow)  return (planNatural === 2 || planNatural === 3) ? planNatural : planLow;
  return planNatural;
}

function refreshPeek() {
  if (peekOpen) $("peekBtn").innerHTML = '<span class="peek-num">' + currentPlan() + '</span>';
  else $("peekBtn").textContent = "PEEK";
}

function syncGetMissButtons() {
  $("getItBtn").classList.toggle("active", forceHigh);
  $("missBtn").classList.toggle("active", forceLow);
  $("getItBtn").classList.toggle("muted", forceLow);
  $("missBtn").classList.toggle("muted", forceHigh);
  $("getItBtn").disabled = forceLow;
  $("missBtn").disabled = forceHigh;
}

function newRoundPlan() {
  forceHigh = false; forceLow = false; peekOpen = false;
  planKey = null;
  planHigh = 5 + Math.floor(Math.random() * 2);   // 5 or 6
  planLow  = 2 + Math.floor(Math.random() * 2);   // 2 or 3
  syncGetMissButtons();
  refreshPeek();
}

$("getItBtn").addEventListener("click", () => {
  if (spinning || forceLow) return;
  forceHigh = !forceHigh; syncGetMissButtons(); refreshPeek();
});
$("missBtn").addEventListener("click", () => {
  if (spinning || forceHigh) return;
  forceLow = !forceLow; syncGetMissButtons(); refreshPeek();
});
$("peekBtn").addEventListener("click", () => {
  if (spinning) return;
  peekOpen = !peekOpen; refreshPeek();
});

// 💬 small message at the top of the screen
function toast(text) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  $("fxLayer").appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// teacher can tap a scoreboard to choose whose turn it is
document.querySelectorAll(".team").forEach(el => el.addEventListener("click", () => {
  if (spinning) return;
  const t = el.dataset.team;
  if (gapFor(t) >= MAX_GAP) {
    toast("⚖️ " + teamName(t) + " is " + MAX_GAP + " ahead — the other team goes first!");
    restart(el, "shake");
    return;
  }
  currentTeam = t;
  updateTeams();
}));

// =====================================================
// SPIN
// =====================================================
function untriedIndexes() {
  const out = [];
  deck.forEach((w, i) => { if (!tried.has(w.text)) out.push(i); });
  return out;
}

function allDone() {
  wordBox.classList.remove("done", "super");
  $("superTag").classList.remove("show");
  renderPlaceholder("🎉 All words done! Press End Game");
  restart(wordBox, "shake"); sNo();
}

async function spin({ short = false } = {}) {
  if (spinning) return;
  let pool = untriedIndexes();
  if (!pool.length && short) {
    // Shuffle: fall back to words shown but not read yet
    deck.forEach((w, i) => { if (!completed.has(w.text) && i !== idx) pool.push(i); });
  }
  if (!pool.length) { allDone(); return false; }
  spinning = true;
  $("superTag").classList.remove("show");
  wordBox.classList.remove("done", "land", "super");
  wordBox.classList.add("spinning");

  const target = pool[Math.floor(Math.random() * pool.length)];
  const ticks = short ? 8 : 18;
  for (let t = 0; t < ticks; t++) {
    renderWord(deck[Math.floor(Math.random() * deck.length)]);
    restart(wordInner, "roll");
    sTick();
    await new Promise(r => setTimeout(r, 45 + t * t * (short ? 1.6 : 0.9)));
  }

  wordBox.classList.remove("spinning");
  showWord(target);
  restart(wordInner, "roll");
  restart(wordBox, "land");
  sLand();
  spinning = false;
  return true;
}

// press down / release on the spin button (mouse + touch)
spinBtn.addEventListener("pointerdown", () => {
  if (spinReady && !spinning) { spinBtn.classList.remove("bounce"); spinBtn.classList.add("pressed"); }
});
spinBtn.addEventListener("pointerup", () => {
  if (!spinBtn.classList.contains("pressed")) return;
  spinBtn.classList.remove("pressed");
  restart(spinBtn, "bounce");
});
["pointerleave", "pointercancel"].forEach(ev =>
  spinBtn.addEventListener(ev, () => spinBtn.classList.remove("pressed")));
spinBtn.addEventListener("animationend", () => spinBtn.classList.remove("bounce"));

spinBtn.addEventListener("click", async () => {
  clearWordHint();
  if (!spinReady || spinning) { if (!spinning) sNo(); return; }
  if (!spinBtn.classList.contains("bounce")) restart(spinBtn, "bounce"); // keyboard / quick taps
  goldSparkles();
  setSpinReady(false);
  const ok = await spin();
  if (!ok) setSpinReady(true);
});

// =====================================================
// MARK COMPLETE (tap the white box)
// =====================================================

wordBox.addEventListener("pointerdown", () => {
  if (!spinning && idx >= 0 && !completed.has(deck[idx].text)) wordBox.classList.add("pressing");
});
["pointerup", "pointerleave", "pointercancel"].forEach(ev =>
  wordBox.addEventListener(ev, () => wordBox.classList.remove("pressing")));

const wait = ms => new Promise(r => setTimeout(r, ms));

// 🎊 a 2-second celebration, different for 4, 5 and 6
function bigRollFx(n) {
  const cfg = {
    4: { text: "😎 NICE! 😎" },
    5: { text: "🤩 AWESOME! 🤩" },
    6: { text: "🔥 AMAZING!! 🔥" }
  }[n];
  wordBox.classList.remove("bob", "land", "shake", "pressing");
  wordBox.classList.add("fx" + n);

  const c = centerOf(wordBox);
  const banner = document.createElement("div");
  banner.className = "roll-banner r" + n;
  banner.textContent = cfg.text;
  banner.style.left = c.x + "px";
  banner.style.top = (c.y - c.h * 0.5) + "px";
  $("fxLayer").appendChild(banner);
  setTimeout(() => banner.remove(), 2100);

  if (n === 4) {
    // 😎 emoji rain
    dropConfetti(26);
    setTimeout(() => dropConfetti(22), 500);
    setTimeout(() => dropConfetti(18), 1000);
    [523, 659, 784].forEach((f, i) => tone(f, 0.2, "triangle", 0.13, i * 0.12));
  } else if (n === 5) {
    // 🤩 fireworks in waves
    const fx = theme.confetti;
    for (let wave = 0; wave < 5; wave++) {
      setTimeout(() => {
        const x = window.innerWidth * (0.15 + Math.random() * 0.7);
        const y = window.innerHeight * (0.12 + Math.random() * 0.45);
        for (let i = 0; i < 18; i++) {
          const ang = (Math.PI * 2 * i) / 18;
          const dist = 90 + Math.random() * 110;
          particle("star", fx[i % fx.length], x, y, Math.cos(ang) * dist, Math.sin(ang) * dist, Math.random() * 0.08);
        }
        tone(500 + wave * 140, 0.22, "triangle", 0.1);
      }, wave * 380);
    }
    [659, 784, 988, 1175].forEach((f, i) => tone(f, 0.2, "triangle", 0.13, i * 0.1));
  } else {
    // 🔥 the biggest: flash, screen shake, fountains from the box
    const flash = document.createElement("div");
    flash.className = "flash";
    $("fxLayer").appendChild(flash);
    setTimeout(() => flash.remove(), 700);
    $("game-area").classList.add("screenshake");
    for (let wave = 0; wave < 6; wave++) {
      setTimeout(() => {
        const fx = theme.superFx;
        const cc = centerOf(wordBox);
        for (let i = 0; i < 16; i++) {
          const spread = (i / 15 - 0.5) * 2;                 // -1 … 1
          particle("star", fx[(i + wave) % fx.length], cc.x + spread * cc.w * 0.4, cc.y + cc.h * 0.35,
                   spread * 230, -190 - Math.random() * 190, Math.random() * 0.1);
        }
        tone(300 + wave * 120, 0.18, "sawtooth", 0.06);
      }, wave * 330);
    }
    [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, 0.22, "triangle", 0.14, i * 0.09));
  }
}
function clearRollFx() {
  wordBox.classList.remove("fx4", "fx5", "fx6");
  $("game-area").classList.remove("screenshake");
}
let rollToken = 0;   // bumps on restart so an old dice roll can't touch a new game

// 🎲 big numbers rolling 1…6 (7 for a super word) with the emoji beside them
function layoutDice() {
  wordInner.style.fontSize = Math.max(40, baseSize() * 0.95) + "px";
}
async function rollDice(coins, special, token) {
  wordInner.className = "dice";
  layoutDice();
  wordInner.innerHTML =
    `<span class="dice-cap">🎲 Rolling the dice… 🎲</span>` +
    `<span class="dice-row"><span class="dnum">?</span><span class="demoji">${theme.item}</span></span>`;
  const numEl = wordInner.querySelector(".dnum");
  const max = special ? 7 : 6;
  const ticks = special ? 22 : 18;
  const slow = special ? 0.5 : 0.65;
  let prev = 0;
  for (let t = 0; t < ticks; t++) {
    if (token !== rollToken) return false;
    let n;
    do { n = 1 + Math.floor(Math.random() * max); }
    while (n === prev || (t === ticks - 1 && n === coins));
    prev = n;
    numEl.textContent = n;
    restart(numEl, "dtick");
    tone(380 + t * 40, 0.05, "square", 0.06);
    await wait(55 + t * t * slow);
  }
  if (token !== rollToken) return false;
  // 🎯 landing on the final number
  numEl.textContent = coins;
  wordInner.classList.add("dland");
  wordInner.querySelector(".dice-cap").textContent = "🎉 It landed on… 🎉";
  return true;
}

wordBox.addEventListener("click", async () => {
  wordBox.classList.remove("pressing");
  clearWordHint();
  if (spinning || idx < 0) return;
  const w = deck[idx];
  if (completed.has(w.text)) { restart(wordBox, "shake"); return; }

  const team = currentTeam;
  const coins = currentPlan();
  const color = pick(theme.done);
  completed.set(w.text, { coins, color });
  const special = coins === 7;
  const token = rollToken;
  spinning = true;            // locks Shuffle / Next / Prev / Skip until the points are added
  updateInfo();

  // bob down + release + shake, yellow star burst
  restart(wordBox, "bob");
  burstStars();
  sSparkle();
  await wait(220);
  if (token !== rollToken) return;
  wordBox.style.setProperty("--done", color);
  wordBox.classList.add("done");
  $("superTag").classList.remove("show");

  // 🎲 roll the dice first…
  const ok = await rollDice(coins, special, token);
  if (!ok) return;
  special ? sFanfare() : (sLand(), coins < 4 && sWin());
  burstStars();
  if (special) {
    wordBox.classList.add("super"); superCelebration();
    await wait(1300);
  } else if (coins >= 4) {
    bigRollFx(coins);            // 🎊 4, 5 or 6: a different 2-second celebration
    await wait(2000);
    clearRollFx();
  } else {
    await wait(800);
  }
  if (token !== rollToken) return;

  // …then "You got n coins!"
  renderReward(w, coins);
  await wait(special ? 1500 : 900);
  if (token !== rollToken) return;

  // money bags fly to the scoreboard, then score updates
  flyBags(coins, team, () => {
    if (token !== rollToken) return;
    scores[team] += coins;
    updateTeams();
    restart($("score-" + team), "pop");

    const chip = document.createElement("span");
    chip.textContent = w.text;
    $("words-" + team).prepend(chip);

    // next team, and only now the spin button wakes up
    spinning = false;
    switchTeam();
    setSpinReady(true);
  });
});

// 🌈 7-coin SUPER WORD: flash, rainbow box, spinning rays, firework waves
function superCelebration() {
  const flash = document.createElement("div");
  flash.className = "flash";
  $("fxLayer").appendChild(flash);
  setTimeout(() => flash.remove(), 700);

  const banner = document.createElement("div");
  banner.className = "super-banner";
  banner.textContent = "🌟 SUPER WORD! 🌟";
  $("fxLayer").appendChild(banner);
  setTimeout(() => banner.remove(), 2600);

  const fx = theme.superFx;
  for (let wave = 0; wave < 4; wave++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.15 + Math.random() * 0.7);
      const y = window.innerHeight * (0.15 + Math.random() * 0.5);
      for (let i = 0; i < 22; i++) {
        const ang = (Math.PI * 2 * i) / 22;
        const dist = 120 + Math.random() * 160;
        particle("star", fx[i % fx.length], x, y, Math.cos(ang) * dist, Math.sin(ang) * dist, Math.random() * 0.1);
      }
      tone(300 + wave * 150, 0.25, "sine", 0.08);
    }, 300 + wave * 380);
  }
}

function centerOf(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
}

// ⭐ yellow stars all around the word box
function burstStars() {
  const c = centerOf(wordBox);
  const n = 34;
  for (let i = 0; i < n; i++) {
    const ang = (Math.PI * 2 * i) / n;
    // start on the edge of the box
    const sx = c.x + Math.cos(ang) * c.w * 0.5;
    const sy = c.y + Math.sin(ang) * c.h * 0.5;
    const dist = 90 + Math.random() * 160;
    particle("star", theme.burst[i % theme.burst.length], sx, sy, Math.cos(ang) * dist, Math.sin(ang) * dist, Math.random() * 0.15);
  }
}

// ✨ golden sparkles all around the spin box, flying outward
function goldSparkles() {
  const c = centerOf(spinWrap);
  sSparkle();

  const ring = document.createElement("div");
  ring.className = "spin-ring";
  ring.style.left = c.x + "px";
  ring.style.top = c.y + "px";
  ring.style.width = c.w + "px";
  ring.style.height = c.h + "px";
  $("fxLayer").appendChild(ring);
  setTimeout(() => ring.remove(), 900);

  const n = 26;
  for (let i = 0; i < n; i++) {
    const ang = (Math.PI * 2 * i) / n;
    const sx = c.x + Math.cos(ang) * c.w * 0.5;
    const sy = c.y + Math.sin(ang) * c.h * 0.5;
    const dist = 70 + Math.random() * 110;
    particle("sparkle", theme.sparkle[i % theme.sparkle.length], sx, sy, Math.cos(ang) * dist, Math.sin(ang) * dist, Math.random() * 0.08);
  }
}

function particle(cls, emoji, x, y, dx, dy, delay) {
  const el = document.createElement("div");
  el.className = cls;
  el.textContent = emoji;
  el.style.left = x + "px";
  el.style.top = y + "px";
  el.style.setProperty("--dx", dx + "px");
  el.style.setProperty("--dy", dy + "px");
  el.style.setProperty("--rot", (Math.random() * 180 - 90) + "deg");
  el.style.setProperty("--s", (0.8 + Math.random() * 0.8).toFixed(2));
  el.style.animationDelay = delay + "s";
  $("fxLayer").appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

function flyBags(count, team, done) {
  const from = centerOf(wordBox);
  const to = centerOf($("score-" + team));
  for (let i = 0; i < count; i++) {
    const bag = document.createElement("div");
    bag.className = "fly-bag";
    bag.textContent = theme.item;
    bag.style.left = from.x + (i - count / 2) * 34 + "px";
    bag.style.top = from.y + "px";
    $("fxLayer").appendChild(bag);
    setTimeout(() => {
      bag.style.left = to.x + "px";
      bag.style.top = to.y + "px";
      bag.classList.add("go");
      bag.style.opacity = "0";
    }, 60 + i * 70);
    setTimeout(() => bag.remove(), 1200 + i * 70);
  }
  setTimeout(done, 800 + count * 70);
}

// =====================================================
// MODERATOR BUTTONS
// =====================================================
// Shuffle / Previous / Next change the word for the SAME player
$("shuffleBtn").addEventListener("click", () => {
  if (spinning) return;
  // any random unread word (prefer ones not shown yet)
  let pool = untriedIndexes().filter(i => i !== idx);
  if (!pool.length) deck.forEach((w, i) => { if (!completed.has(w.text) && i !== idx) pool.push(i); });
  if (!pool.length) { allDone(); return; }
  showWord(pool[Math.floor(Math.random() * pool.length)]);
});

function shiftTo(dir) {
  if (spinning) return;
  const target = stepWord(dir);
  if (target < 0) { allDone(); return; }
  showWord(target);
}
$("prevWordBtn").addEventListener("click", () => shiftTo(-1));
$("nextWordBtn").addEventListener("click", () => shiftTo(1));

// Skip Turn: player couldn't read it → no coins, other team, spin wakes up
$("skipBtn").addEventListener("click", () => {
  if (spinning || spinReady) return;
  switchTeam();
  setSpinReady(true);
  wordBox.classList.remove("done", "super");
  $("superTag").classList.remove("show");
  renderPlaceholder("Press SPIN 👉");
});

$("mainMenuBtn").addEventListener("click", () => { window.location.href = "index.html"; });

// =====================================================
// END GAME
// =====================================================
$("endGameBtn").addEventListener("click", () => {
  const a = scores.t1, b = scores.t2;
  const wt = $("winnerText");
  if (a === b) {
    wt.style.color = "#333";
    wt.textContent = "🤝 It's a Tie!";
  } else {
    const win = a > b ? "t1" : "t2";
    wt.style.color = teamColors[teamColor[win]][0];
    wt.textContent = teamName(win) + " Wins!";
  }
  $("finalScores").innerHTML =
    `<b style="color:${teamColors[teamColor.t1][0]}">${teamName("t1")}: <span class="fnum">${a}</span> ${theme.item}</b> &nbsp;&nbsp; ` +
    `<b style="color:${teamColors[teamColor.t2][0]}">${teamName("t2")}: <span class="fnum">${b}</span> ${theme.item}</b>`;
  $("trophy").textContent = theme.trophy;
  $("endPopup").classList.add("show");
  popupBursts();
  confetti();
  sWin();
});

let confettiTimer = null;
function dropConfetti(n) {
  const bits = theme.confetti;
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.textContent = bits[Math.floor(Math.random() * bits.length)];
    c.style.left = Math.random() * 100 + "vw";
    const dur = 1.8 + Math.random() * 2;
    c.style.animationDuration = dur + "s";
    c.style.animationDelay = Math.random() * 0.4 + "s";
    $("fxLayer").appendChild(c);
    setTimeout(() => c.remove(), (dur + 0.5) * 1000);
  }
}
// keeps raining until stopConfetti()
function confetti() {
  stopConfetti();
  dropConfetti(60);
  confettiTimer = setInterval(() => dropConfetti(10), 150);
}
let popupTimer = null;
// confetti bursting out of the popup, again and again
function popupBursts() {
  const burst = () => {
    const bits = theme.confetti;
    const c = centerOf(document.querySelector(".popup-content"));
    const n = 32;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.2;
      const sx = c.x + Math.cos(ang) * c.w * 0.5;
      const sy = c.y + Math.sin(ang) * c.h * 0.5;
      const dist = 80 + Math.random() * 150;
      particle("star", bits[i % bits.length], sx, sy, Math.cos(ang) * dist, Math.sin(ang) * dist, Math.random() * 0.1);
    }
  };
  burst();
  popupTimer = setInterval(burst, 550);
}
function stopConfetti() {
  if (confettiTimer) clearInterval(confettiTimer);
  if (popupTimer) clearInterval(popupTimer);
  confettiTimer = popupTimer = null;
}

$("playAgainBtn").addEventListener("click", () => {
  stopConfetti();
  $("endPopup").classList.remove("show");
  startGame();
});
$("popupMenuBtn").addEventListener("click", () => { stopConfetti(); window.location.href = "index.html"; });
$("closePopupBtn").addEventListener("click", () => { stopConfetti(); $("endPopup").classList.remove("show"); });

// =====================================================
// START
// =====================================================
function startGame() {
  clearWordHint();
  rollToken++;
  clearRollFx();
  lastLeader = null;
  lastLead = null;
  resetState();
  ["t1", "t2"].forEach(t => $("words-" + t).innerHTML = "");
  wordBox.classList.remove("done", "super");
  $("superTag").classList.remove("show");
  renderPlaceholder("Press SPIN 👉");
  setSpinReady(true);
  newRoundPlan();
  updateTeams();
  updateInfo();
}

window.addEventListener("resize", () => {
  if (wordInner.classList.contains("placeholder")) renderPlaceholder(wordInner.textContent);
  else if (wordInner.classList.contains("dice")) layoutDice();
  else if (wordInner.classList.contains("reward") && idx >= 0) renderReward(deck[idx], completed.get(deck[idx].text).coins);
  else if (idx >= 0) fitWord();
});

function applyTheme(key) {
  if (!themes[key]) key = "coins";          // unknown theme → fall back instead of breaking
  theme = themes[key];
  document.body.dataset.theme = key;
  $("title").textContent = theme.title;
  document.title = theme.title.replace(/^\S+\s/, "") + " Game";
  document.querySelectorAll(".team-score .bag").forEach(el => el.textContent = theme.item);
  document.querySelectorAll("#spinBtn .glit").forEach((el, i) => el.textContent = theme.glit[i % theme.glit.length]);
  $("superTag").textContent = `🌟 Super Word! 7 ${theme.many} 🌟`;
  $("trophy").textContent = theme.trophy;
  // re-colour a reward that is on screen now
  if (wordInner.classList.contains("reward") && idx >= 0 && completed.has(deck[idx].text)) {
    const c = completed.get(deck[idx].text);
    c.color = pick(theme.done);
    wordBox.style.setProperty("--done", c.color);
    renderReward(deck[idx], c.coins);
  }
}
// ➕➖ word box + spin box size (remembered on this device)
let zoom = 1;
try { zoom = parseFloat(localStorage.getItem("spinblend_zoom")) || 1; } catch (e) {}
function setZoom(z) {
  zoom = Math.min(1.8, Math.max(0.6, Math.round(z * 10) / 10));
  document.documentElement.style.setProperty("--zoom", zoom);
  $("zoomVal").textContent = Math.round(zoom * 100) + "%";
  try { localStorage.setItem("spinblend_zoom", zoom); } catch (e) {}
  requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
}
$("zoomIn").addEventListener("click", () => setZoom(zoom + 0.1));
$("zoomOut").addEventListener("click", () => setZoom(zoom - 0.1));
setZoom(zoom);

// 🔄 the Theme dropdown always matches the themes this game.js really has
// (so a half-updated / cached copy can never show a theme that does nothing)
const BUILD = "20261202a";
(function syncThemeList() {
  const sel = $("themeSel");
  [...sel.options].forEach(o => { if (!themes[o.value]) o.remove(); });
  Object.keys(themes).forEach(k => {
    if (![...sel.options].some(o => o.value === k)) {
      const o = document.createElement("option");
      o.value = k;
      o.textContent = themes[k].item + " " + themes[k].title.replace(/^\S+\s/, "").replace(/ Blends$/, "");
      sel.appendChild(o);
    }
  });
  $("buildTag").textContent = "version " + BUILD + " · " + Object.keys(themes).length + " themes";
})();
$("themeSel").value = "coins";
$("themeSel").addEventListener("change", e => applyTheme(e.target.value));

fillDropdowns();
applyColors();
applyTheme("coins");
startGame();
