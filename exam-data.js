const EXAM_DATA = {
  // ==========================================
  // 1. WRITING VARIANTS (1–4)
  // ==========================================
  writingVariants: [
    {
      variantId: "Writing Variant 1",
      task1Text: "The bar graph below shows the stock price of four different technology companies from 2011 to 2016.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      task1Image: "wt1.png",
      task2Text: "Some people think that all university students should study whatever they like. Others believe that they should only be allowed to study subjects that will be useful in the future, such as those related to science and technology.\n\nDiscuss both these views and give your own opinion."
    },
    {
      variantId: "Writing Variant 2",
      task1Text: "The charts below illustrate which of 3 fast food restaurants were the most preferred amongst teenagers in Vietnam and Indonesia in 2017 and predictions for 2027.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      task1Image: "wt2.png",
      task2Text: "There is an increasing trend around the world of married couples deciding not to have children.\n\nDiscuss the advantages and disadvantages for couples who decide to do this."
    },
    {
      variantId: "Writing Variant 3",
      task1Text: "The table below shows the expenses of a used bookstore in Scotland for the first and last month of the same year.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      task1Image: "wt3.png",
      task2Text: "Some people think that the teenage years are the happiest time of most people’s lives. Others think that adult life brings more happiness, in spite of greater responsibility.\n\nDiscuss both views and give your own opinion."
    },
    {
      variantId: "Writing Variant 4",
      task1Text: "The diagram below shows the stages in the food production chain of the United States.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      task1Image: "wt4.png",
      task2Text: "In many professional sports, there is an increase in the number of athletes using banned substances to improve their performance.\n\nWhat are the causes of the phenomenon and what are some of the possible solutions?"
    }
  ],

  // ==========================================
  // 2. LISTENING (40 QUESTIONS — ROOM AUDIO)
  // ==========================================
  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Questions 1–10",
        html: `
          <p style="margin-bottom: 14px; color: #475569;">Complete the notes below. Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:18px; line-height:2.2; font-size:15px;">
            <h4 style="margin-bottom:8px; color:#0b1a30;">Flanders Conference Hotel</h4>
            <div><em>Example:</em> Customer Services Manager: <strong>Angela</strong></div>
            <div style="margin-top:6px;"><strong>Date available</strong></div>
            <div>• weekend beginning February 4th</div>
            <div style="margin-top:10px;"><strong>Conference facilities</strong></div>
            <div>• the <strong>1</strong> <input type="text" id="lis_q1" class="inline-q"> room for talks</div>
            <div>• (projector and <strong>2</strong> <input type="text" id="lis_q2" class="inline-q"> available)</div>
            <div>• area for coffee and an <strong>3</strong> <input type="text" id="lis_q3" class="inline-q"></div>
            <div>• free <strong>4</strong> <input type="text" id="lis_q4" class="inline-q"> throughout</div>
            <div>• a standard buffet lunch costs $ <strong>5</strong> <input type="text" id="lis_q5" class="inline-q"> per head</div>
            <div style="margin-top:10px;"><strong>Accommodation</strong></div>
            <div>• Rooms will cost $ <strong>6</strong> <input type="text" id="lis_q6" class="inline-q"> including breakfast.</div>
            <div style="margin-top:10px;"><strong>Other facilities</strong></div>
            <div>• The hotel also has a spa and rooftop <strong>7</strong> <input type="text" id="lis_q7" class="inline-q"></div>
            <div>• There's a free shuttle service to the <strong>8</strong> <input type="text" id="lis_q8" class="inline-q"></div>
            <div style="margin-top:10px;"><strong>Location</strong></div>
            <div>• Wilby Street (quite near the <strong>9</strong> <input type="text" id="lis_q9" class="inline-q"></div>
            <div>• near to restaurants and many <strong>10</strong> <input type="text" id="lis_q10" class="inline-q"></div>
          </div>
        `
      },
      {
        part: 2,
        title: "Part 2: Questions 11–20",
        html: `
          <p style="margin-bottom:8px; font-weight:bold;">Questions 11–12: Choose TWO letters, A–E. Which TWO activities that volunteers do are mentioned?</p>
          <div id="lis_q11_12_group" style="line-height:1.9; margin-bottom:14px;">
            <label style="display:block;"><input type="checkbox" name="lis_multi_11_12" value="A"> A. decorating</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_11_12" value="B"> B. cleaning</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_11_12" value="C"> C. delivering meals</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_11_12" value="D"> D. shopping</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_11_12" value="E"> E. childcare</label>
          </div>
          <p style="margin-bottom:8px; font-weight:bold;">Questions 13–14: Choose TWO letters, A–E. Which TWO ways that volunteers can benefit from volunteering are mentioned?</p>
          <div id="lis_q13_14_group" style="line-height:1.9; margin-bottom:16px;">
            <label style="display:block;"><input type="checkbox" name="lis_multi_13_14" value="A"> A. learning how to be part of a team</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_13_14" value="B"> B. having a sense of purpose</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_13_14" value="C"> C. realising how lucky they are</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_13_14" value="D"> D. improved ability at time management</label>
            <label style="display:block;"><input type="checkbox" name="lis_multi_13_14" value="E"> E. boosting their employment prospects</label>
          </div>
          <p style="margin:14px 0 10px; font-weight:bold;">Questions 15–20: Match A–G to Questions 15–20.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; padding:12px; border-radius:4px; font-size:13px; margin-bottom:14px; line-height:1.7;">
            <strong>A.</strong> overcome physical difficulties<br>
            <strong>B.</strong> rediscover skills not used for a long time<br>
            <strong>C.</strong> improve their communication skills<br>
            <strong>D.</strong> solve problems independently<br>
            <strong>E.</strong> escape isolation<br>
            <strong>F.</strong> remember past times<br>
            <strong>G.</strong> start a new hobby
          </div>
          <div class="q-row"><strong>15.</strong> Habib <select id="lis_q15"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>16.</strong> Consuela <select id="lis_q16"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>17.</strong> Minh <select id="lis_q17"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>18.</strong> Tanya <select id="lis_q18"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>19.</strong> Alexei <select id="lis_q19"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>20.</strong> Juba <select id="lis_q20"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
        `
      },
      {
        part: 3,
        title: "Part 3: Questions 21–30",
        html: `
          <p style="margin-bottom: 14px; color: #475569;">Complete the notes below. Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:18px; line-height:2.2; font-size:15px; margin-bottom:16px;">
            <h4 style="margin-bottom:8px; color:#0b1a30;">Background on school marching band</h4>
            <div>• It consists of around <strong>21</strong> <input type="text" id="lis_q21" class="inline-q"> students.</div>
            <div>• It is due to play in a <strong>22</strong> <input type="text" id="lis_q22" class="inline-q"> band competition.</div>
            <div>• It has been invited to play in the town’s <strong>23</strong> <input type="text" id="lis_q23" class="inline-q"></div>
            <div>• They have listened to a talk by a <strong>24</strong> <input type="text" id="lis_q24" class="inline-q"></div>
            <div>• Joe will discuss a <strong>25</strong> <input type="text" id="lis_q25" class="inline-q"> with the band.</div>
            <div>• Joe hopes the band will attend a <strong>26</strong> <input type="text" id="lis_q26" class="inline-q"> next month.</div>
          </div>
          <p style="margin:14px 0 10px; font-weight:bold;">Questions 27–30: Match A–F to Questions 27–30.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; padding:12px; border-radius:4px; font-size:13px; margin-bottom:14px; line-height:1.7;">
            <strong>A.</strong> makes a lot of mistakes in rehearsals<br>
            <strong>B.</strong> keeps making unhelpful suggestions<br>
            <strong>C.</strong> has difficulty with rhythm<br>
            <strong>D.</strong> misses too many rehearsals<br>
            <strong>E.</strong> has a health problem<br>
            <strong>F.</strong> doesn't mix with other students
          </div>
          <div class="q-row"><strong>27.</strong> flautist <select id="lis_q27"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></div>
          <div class="q-row"><strong>28.</strong> trumpeter <select id="lis_q28"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></div>
          <div class="q-row"><strong>29.</strong> trombonist <select id="lis_q29"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></div>
          <div class="q-row"><strong>30.</strong> percussionist <select id="lis_q30"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></div>
        `
      },
      {
        part: 4,
        title: "Part 4: Questions 31–40",
        html: `
          <p style="margin-bottom: 14px; color: #475569;">Complete the notes below. Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:18px; line-height:2.2; font-size:15px;">
            <h4 style="margin-bottom:8px; color:#0b1a30;">Concerts in university arts festival</h4>
            <div>• studied piano and <strong>31</strong> <input type="text" id="lis_q31" class="inline-q"></div>
            <div>• compositions show a great deal of <strong>32</strong> <input type="text" id="lis_q32" class="inline-q"></div>
            <div>• her music is very expressive and also <strong>33</strong> <input type="text" id="lis_q33" class="inline-q"></div>
            <div>• festival will include her <strong>34</strong> <input type="text" id="lis_q34" class="inline-q"> called <em>The Oresteia</em></div>
            <div>• sounds in <em>The Oresteia</em> as <strong>35</strong> <input type="text" id="lis_q35" class="inline-q"></div>
            <div>• performed by piano and <strong>36</strong> <input type="text" id="lis_q36" class="inline-q"></div>
            <div>• celebrates Australia’s cultural <strong>37</strong> <input type="text" id="lis_q37" class="inline-q"></div>
            <div>• studied <strong>38</strong> <input type="text" id="lis_q38" class="inline-q"> before studying music</div>
            <div>• composer of music for <strong>39</strong> <input type="text" id="lis_q39" class="inline-q"></div>
            <div>• music for the 1996 <strong>40</strong> <input type="text" id="lis_q40" class="inline-q"></div>
          </div>
        `
      }
    ],
    answers: {
      1: ["tesla"], 2: ["microphone"], 3: ["exhibition"], 4: ["wifi", "wi-fi"], 5: ["45", "forty-five", "forty five"],
      6: ["135"], 7: ["pool"], 8: ["airport"], 9: ["sea"], 10: ["clubs"],
      11: ["a", "e"], 12: ["a", "e"], 13: ["b", "e"], 14: ["b", "e"],
      15: ["f"], 16: ["a"], 17: ["e"], 18: ["g"], 19: ["d"], 20: ["c"],
      21: ["50", "fifty"], 22: ["regional"], 23: ["carnival"], 24: ["drummer"], 25: ["film"], 26: ["parade"],
      27: ["d"], 28: ["b"], 29: ["e"], 30: ["f"],
      31: ["violin"], 32: ["energy"], 33: ["complex"], 34: ["opera"], 35: ["disturbing"],
      36: ["clarinet"], 37: ["diversity"], 38: ["physics"], 39: ["dance"], 40: ["olympics", "the olympics"]
    }
  },

  // ==========================================
  // 3. READING VARIANTS (FULL DOCX TEXTS)
  // ==========================================
  readingVariants: [
    {
      variantId: "Reading Variant 1",
      passages: [
        {
          part: 1,
          title: "Passage 1: Conquering the South Pole (Questions 1–13)",
          passageHtml: `
            <h3 style="margin-bottom:6px;">Conquering the South Pole</h3>
            <p style="font-style:italic; color:#475569; margin-bottom:14px;">The skills of an explorer in the early 20th century</p>
            <p style="margin-bottom:12px;">Roald Amundsen was a Norwegian explorer who, in 1906, had become famous for being the first to sail the Arctic's legendary Northwest Passage from the Atlantic to the Pacific. In 1911 he was at the opposite end of the world, in the Antarctic, aiming for the most prestigious prize the world of exploration still offered: the South Pole. His diary entry for 12th September of that year read: 'Not much visibility. Nasty breeze from South. -52°C. The dogs clearly affected by the cold ... prospect of milder weather doubtful.'</p>
            <p style="margin-bottom:12px;">Planned with characteristic attention to detail, this bold venture was also the result of coincidence. Two years earlier Amundsen had been immersed in plans to go to the North Pole, when he received news (later contested) that the American Robert Peary had already claimed that Pole. At that instant, Amundsen recalled later, 'I decided on my change of front to turn and face to the South.' As Amundsen reckoned, if he won the South Pole, fame as well as financing of future exploration would be secure.</p>
            <p style="margin-bottom:12px;">Winning the South Pole, however, was not to be taken for granted. Also heading south was the well-advertised British Antarctic Expedition, under the command of Captain Robert Falcon Scott. Amundsen was keenly conscious of his rival; tormented by the prospect that Scott might beat him, Amundsen acted too soon, starting off with his team in September 1911, before the arrival of polar springtime and manageable weather. The result was frostbite on the feet of his men that would require a month to heal. Four days after his premature start Amundsen assessed his party's situation dispassionately, and made the decision to return and wait for a time so as not to risk lives.</p>
            <p style="margin-bottom:12px;">This false start is a reminder that there is no such thing as an inevitable outcome in the risky enterprise of polar exploration. Methodical and careful, Amundsen was also a man of towering ambition, with dreams and impulses that drive all explorers to risk their lives in wild places. Amundsen's greatness is not that he lacked such driving forces, but that he mastered them. The ability to regain and maintain perspective in the pursuit of a personal dream is a rare asset. Like other great explorers, Amundsen knew when to turn back.</p>
            <p style="margin-bottom:12px;">They began the journey for a second time on October 20. Ahead, across unknown terrain, lay a difficult hike over (and occasionally into) crevasses*, around the abysses and ice of the Queen Maud Mountains, and onto the Polar Plateau, through unpredictable weather. Yet without any major incident, on December 14 1911 the Norwegians reached their goal, the geographical South Pole, on schedule.</p>
            <p style="margin-bottom:12px;">Before leaving their temporary camp at the South Pole, Amundsen left a letter for Norway's King Haakon VII on special notepaper he had brought, which also contained 'a few words to Scott, who I presume will be the first to come here after us'. The letter ensured a report of his success in the event of some disaster, and was an elegant way of telling Scott, 'I won'. Scott's honorable safeguarding of this letter would be the proof of Amundsen's success. On their return, the men abandoned surplus food, some of which was gratefully collected by Scott's party, and early on January 26, 1912, the polar victors arrived back to their base. 'Good morning, my dear Lindstrom,' Amundsen greeted his startled cook. 'Have you any coffee for us?'</p>
            <p style="margin-bottom:12px;">The contrast between what Apsley Cherry-Garrard, the chronicler of the British expedition, called Amundsen's 'business-like' operation and Scott's 'first-rate tragedy' highlights issues that still concern adventurers and explorers today. Amundsen traveled with four sledges loaded with supplies, each weighing 880 pounds and pulled by 13 dogs. He and his four companions traveled behind the sledges on skis, a skill at which the Norwegians were adept. Scott, however, only took a few dogs. Instead he used ponies for transporting supplies, but these had to have food carried for them and had difficulty coping with the sub-zero temperatures. His most expensive investment was three motor sledges, but these required fuel, and it soon became apparent that the team were unable to carry out the necessary maintenance to fix them when they broke down. Scott was not a proficient skier, so he and his men had to walk, and for much of the way they were pulling their own sledges.</p>
            <p style="margin-bottom:12px;">Amundsen was also better prepared in the way he organized the depots of supplies left at regular intervals on their journey to the South Pole, ready to be picked up on their return. He used lines of flags at regular intervals together with piles of stones so there was no danger of missing the food depots. As well as having more depots than Scott, he also left three times the amount of food Scott did in depots; Scott badly underestimated the amount of calories that would be needed in these conditions and the rations provided were deficient in vitamins B and C, meaning the men became increasingly malnourished and weak.</p>
            <p style="margin-bottom:12px;">At root, though, the contrast between Amundsen and Scott is not about details of management but broad outlooks. 'In Norway there is very little tolerance for failure in expeditions,' one historian says. 'You go and you come back whole.' The British, in contrast, emphasized the struggle, believing that character, not skill, would win out in the end.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 1–7 (TRUE / FALSE / NOT GIVEN)</h4>
            <div class="q-block"><p><strong>1.</strong> Amundsen first gained fame for travelling on foot from the Atlantic to the Pacific.</p><label><input type="radio" name="rd_q1" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q1" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q1" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>2.</strong> Amundsen had met Captain Scott on a previous expedition.</p><label><input type="radio" name="rd_q2" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q2" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q2" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>3.</strong> When Amundsen and his team set out in September, the weather conditions were good.</p><label><input type="radio" name="rd_q3" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q3" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q3" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>4.</strong> Amundsen realised that it was unwise to continue with the expedition in September.</p><label><input type="radio" name="rd_q4" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q4" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q4" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>5.</strong> Amundsen's second attempt to reach the South Pole took a different route from the first.</p><label><input type="radio" name="rd_q5" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q5" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q5" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>6.</strong> Amundsen left a letter at the South Pole intended only for Scott.</p><label><input type="radio" name="rd_q6" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q6" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q6" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>7.</strong> The food left by Amundsen and his men was useful for Scott.</p><label><input type="radio" name="rd_q7" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q7" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q7" value="NOT GIVEN"> NOT GIVEN</label></div>
            <h4 style="margin:14px 0 8px;">Questions 8–13 (ONE WORD ONLY)</h4>
            <div class="q-row"><strong>8.</strong> used ___ for their own transport <input type="text" id="rd_q8" class="inline-q"></div>
            <div class="q-row"><strong>9.</strong> motor sledges needed fuel and ___ <input type="text" id="rd_q9" class="inline-q"></div>
            <div class="q-row"><strong>10.</strong> depots marked with stones and ___ <input type="text" id="rd_q10" class="inline-q"></div>
            <div class="q-row"><strong>11.</strong> Scott's rations lacked important ___ <input type="text" id="rd_q11" class="inline-q"></div>
            <div class="q-row"><strong>12.</strong> Amundsen: ___ was not acceptable <input type="text" id="rd_q12" class="inline-q"></div>
            <div class="q-row"><strong>13.</strong> Scott: ___ was most important <input type="text" id="rd_q13" class="inline-q"></div>
          `
        },
        {
          part: 2,
          title: "Passage 2: The development of television (Questions 14–26)",
          passageHtml: `
            <h3 style="margin-bottom:12px;">The development of television and its introduction in Britain</h3>
            <p style="margin-bottom:10px;"><strong>A</strong> The possibility of seeing events without being present at them was a dream of humanity for countless centuries. When the telephone emerged as a practical device in the late 1870s, the idea of also 'seeing by electricity' caught the public imagination, and as early as 1878 a cartoonist conceived of the 'telephonoscope', a wildly accurate prediction of global video communication. Various experiments were conducted, and two forms of television were invented almost simultaneously: the electronic and the mechanical.</p>
            <p style="margin-bottom:10px;"><strong>B</strong> In 1897 a German physicist, Ferdinand Braun, developed a method of displaying electronic traces on a fluorescent screen coated inside an evacuated glass bulb. He called this the cathode-ray oscilloscope. A few years later a British scientist, A. A. Campbell Swinton, realized that Braun's device could be used to display pictures transmitted electronically. Campbell Swinton wrote about the possibility of a television system in a scientific journal, Nature, in 1911. However, at that time it could not be built, as the components were not available.</p>
            <p style="margin-bottom:10px;"><strong>C</strong> The real pioneer of electronic television was Vladimir Zworykin. His interest in the field developed when he worked on a cathode-ray tube receiver in St. Petersburg. In 1918 he left Russia for the United States, and in 1923 he patented the principles of the Iconoscope, a camera tube, and in 1924 the Kinescope, or television receiver. The Radio Corporation of America (RCA) recognized the potential of Zworykin's ideas, and in 1929 funded a laboratory for him to continue his research. The work was conducted in secret and Zworykin did not publish his paper describing the Iconoscope in detail until 1933. This was the breakthrough that made electronic television a practical possibility. For the first time, a pick-up device could televise studio and outdoor scenes at a standard of definition that would bear comparison with the cinema.</p>
            <p style="margin-bottom:10px;"><strong>D</strong> Meanwhile, in Britain, public interest in television was stimulated by a Scotsman, John L. Baird. He loved experimenting and, in 1922, found the cause to which he was to devote his life — to invent mechanical television. As he lacked a real understanding of electronics, and would probably have been unaware of Zworykin's work, he began his research using very simple mechanical equipment. Baird successfully transmitted his first crude pictures in April 1925, and gave the first public demonstration of television in 1926. But it was not until 1929 that the government accepted that the technical quality of his pictures had improved sufficiently to allow broadcasting. Transmissions began on frequencies available when normal radio programs had finished for the day. Baird used the late transmission time to his advantage — it became an opportunity to encourage performers from top London shows to the medium. They dropped into his nearby studio after finishing on stage and performed a song or a dance for one of his shows. He developed a large amount of material, and in 1931 he televised the Epsom Derby horse race live.</p>
            <p style="margin-bottom:10px;"><strong>E</strong> However, at the beginning of the 1930s, interest in television in Britain was spreading beyond Baird. The research departments of Britain's two largest record companies came together and formed Electric and Musical Industries Ltd. (EMI) in 1931. The new department of brilliant scientists was led by Isaac Schoenberg, who, like Zworykin, had once worked in Russia. The group first looked to develop cathode-ray receivers, retaining mechanical scanning for generating the picture. However, work on an electronic camera tube started in 1933, after Zworykin's paper was published.</p>
            <p style="margin-bottom:10px;"><strong>F</strong> The EMI team made a successful electronic tube in January 1934 and they called the design the Emitron. This was fundamentally the same as Zworykin's Iconoscope, though there were manufacturing differences that gave it a superior performance. EMI did not immediately give up mechanical scanning, but they now joined forces with the Marconi Company to design the components and circuits of an all-electronic system of television. Very soon the technical superiority of the Marconi-EMI system was so obvious that, on 30 January 1937, the BBC ended transmissions using Baird's television equipment.</p>
            <p style="margin-bottom:10px;"><strong>G</strong> In 1936 television receiving sets were very expensive, possibly costing as much as a small car. Fewer than 500 were in use when the broadcasting service started, and growth was slower than had been hoped for. The signals could only be received clearly within a radius of about 30 miles from the television studio. Gradually the cost of sets came down, and just under 19,000 had been sold by 1939, when television in Britain abruptly came to an end for security reasons. War was about to be declared. The screens were to be dark for nearly seven years until, in 1946, the British government decided to restart television.</p>
            <p style="margin-bottom:10px;"><strong>H</strong> Transmissions restarted with a broadcast of the Victory Parade in London. Television remained confined to the London region until 1949 when studios in Birmingham opened. From then on, coverage gradually spread across Britain. Many people had their first experience of television watching Queen Elizabeth's 1953 coronation ceremony. Households with television receivers opened up their homes to friends and neighbors. As the better-off purchased their new sets, so their old ones were sold on, which enlarged the audience still further. With quality entertainment now cheaply available at home, people went out far less often. Many cinemas and theatres closed down, and town centers became much emptier at night. The television age had finally arrived.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 14–19 (Sections A–H)</h4>
            <div class="q-row"><strong>14.</strong> Delay between idea and production <select id="rd_q14"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>15.</strong> How performers agreed to appear <select id="rd_q15"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>16.</strong> Social effects of broadcasts <select id="rd_q16"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>17.</strong> Confidential research <select id="rd_q17"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>18.</strong> End of mechanical TV <select id="rd_q18"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>19.</strong> Long period of inactivity <select id="rd_q19"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <h4 style="margin:14px 0 8px;">Questions 20–23 (Match A–E)</h4>
            <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:10px;border-radius:4px;font-size:12px;margin-bottom:10px;">
              <strong>A.</strong> Technical aspects and content &nbsp; <strong>B.</strong> Paper on fellow scientist's invention &nbsp; <strong>C.</strong> Public expectations &nbsp; <strong>D.</strong> Sound technology team &nbsp; <strong>E.</strong> Financial support
            </div>
            <div class="q-row"><strong>20.</strong> A. A. Campbell Swinton <select id="rd_q20"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>
            <div class="q-row"><strong>21.</strong> Vladimir Zworykin <select id="rd_q21"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>
            <div class="q-row"><strong>22.</strong> John L. Baird <select id="rd_q22"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>
            <div class="q-row"><strong>23.</strong> Isaac Schoenberg <select id="rd_q23"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>
            <h4 style="margin:14px 0 8px;">Questions 24–26 (NO MORE THAN TWO WORDS AND/OR A NUMBER)</h4>
            <div class="q-row"><strong>24.</strong> Price similar to a ___ <input type="text" id="rd_q24" class="inline-q"></div>
            <div class="q-row"><strong>25.</strong> Radius from studio ___ <input type="text" id="rd_q25" class="inline-q"></div>
            <div class="q-row"><strong>26.</strong> Second city with studios ___ <input type="text" id="rd_q26" class="inline-q"></div>
          `
        },
        {
          part: 3,
          title: "Passage 3: Mercator — The Map Maker (Questions 27–40)",
          passageHtml: `
            <h3 style="margin-bottom:12px;">Mercator — The Map Maker</h3>
            <p style="margin-bottom:10px;">Maps codify the miracle of existence. Gerard Mercator (1512–1594) was described by Robert W. Karrow as 'the first modern, scientific cartographer'. Where his predecessors had adopted a piecemeal approach to cartography, Mercator sought to wrap the world in systematic overlapping maps.</p>
            <p style="margin-bottom:10px;">His life was one of brilliant breakthroughs and abrupt reversals. Some 40 or so of Mercator's letters have survived, together with examples of virtually all of his printed maps and globes. Before he commenced his cosmography, Mercator produced in 1569 an enormous world map on a new projection to solve how a constant compass bearing could be shown as a straight line.</p>
            <p style="margin-bottom:10px;">Mercator's solution was to progressively increase the space between his lines of latitude, away from the equator. Straightening the rhumbs caused areal distortion: at the northern and southern extremities, the polar regions occupied the full width of the map. Few contemporaries understood what he was up to, despite the title explaining it was 'for use in navigation'. His sources were wide-ranging, including an imperial physician in Vienna and the Viceroy of Holstein.</p>
            <p style="margin-bottom:10px;">By the 20th century, Mercator's Projection had been adopted by state cartographers to map North America, and orbs of our solar system appear on the web using his principles.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 27–34 (TRUE / FALSE / NOT GIVEN)</h4>
            <div class="q-block"><p><strong>27.</strong> Cartographers before Mercator had tended to produce separate, individual maps.</p><label><input type="radio" name="rd_q27" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q27" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q27" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>28.</strong> Mercator was critical of the work of his contemporaries.</p><label><input type="radio" name="rd_q28" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q28" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q28" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>29.</strong> During his life, Mercator experienced great changes of fortune.</p><label><input type="radio" name="rd_q29" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q29" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q29" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>30.</strong> Most of Mercator's published work remains intact today.</p><label><input type="radio" name="rd_q30" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q30" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q30" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>31.</strong> Mercator started work on his projection shortly after embarking on his cosmography.</p><label><input type="radio" name="rd_q31" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q31" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q31" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>32.</strong> Mercator's Projection was immediately seen as a major breakthrough.</p><label><input type="radio" name="rd_q32" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q32" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q32" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>33.</strong> Mercator produced an accurate areal description of the world.</p><label><input type="radio" name="rd_q33" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q33" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q33" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>34.</strong> Mercator consulted the work of various people when producing his maps.</p><label><input type="radio" name="rd_q34" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q34" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q34" value="NOT GIVEN"> NOT GIVEN</label></div>
            <h4 style="margin:14px 0 8px;">Questions 35–40 (NO MORE THAN TWO WORDS)</h4>
            <div class="q-row"><strong>35.</strong> Globe as a ___ map <input type="text" id="rd_q35" class="inline-q"></div>
            <div class="q-row"><strong>36.</strong> Could not be shown as a ___ <input type="text" id="rd_q36" class="inline-q"></div>
            <div class="q-row"><strong>37.</strong> Produced ___ at extremities <input type="text" id="rd_q37" class="inline-q"></div>
            <div class="q-row"><strong>38.</strong> Full width taken up by ___ <input type="text" id="rd_q38" class="inline-q"></div>
            <div class="q-row"><strong>39.</strong> Designed for ___ purposes <input type="text" id="rd_q39" class="inline-q"></div>
            <div class="q-row"><strong>40.</strong> Mapping of ___ <input type="text" id="rd_q40" class="inline-q"></div>
          `
        }
      ],
      answers: {
        1: ["false"], 2: ["not given"], 3: ["false"], 4: ["true"], 5: ["not given"], 6: ["false"], 7: ["true"],
        8: ["skis"], 9: ["maintenance"], 10: ["flags"], 11: ["vitamins"], 12: ["failure"], 13: ["character"],
        14: ["b"], 15: ["d"], 16: ["h"], 17: ["c"], 18: ["f"], 19: ["g"],
        20: ["b"], 21: ["e"], 22: ["a"], 23: ["d"],
        24: ["small car"], 25: ["30 miles"], 26: ["birmingham"],
        27: ["true"], 28: ["not given"], 29: ["true"], 30: ["true"], 31: ["false"], 32: ["false"], 33: ["false"], 34: ["true"],
        35: ["two-dimensional", "2d"], 36: ["straight line"], 37: ["areal distortion"], 38: ["polar regions"], 39: ["navigation"], 40: ["north america"]
      }
    },
    {
      variantId: "Reading Variant 2",
      passages: [
        {
          part: 1,
          title: "Passage 1: The Extinction of Cave Bear (Questions 1–13)",
          passageHtml: `
            <h3 style="margin-bottom:10px;">The Extinction of Cave Bear</h3>
            <p style="margin-bottom:10px;">Hervé Bocherens dissolves 30,000-year-old animal bones to analyse chemical isotopes of cave bears, which died out 25,000 years ago. In the Middle Ages, massive skulls were attributed to dragons. Modern grizzly bears were smaller than cave bears. In Chauvet Cave, 150 skeletons, paw prints, and a skull on a stone slab were found. In Hohle Fels, bones and tools show it provided shelter for bears and humans. Bocherens found cave bears ate mainly plants; the Ice Age altered vegetation growth in Europe, and DNA in teeth near the Danube showed newcomers. Competition for caves may have reduced opportunities to hibernate.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 1–6 (TRUE / FALSE / NOT GIVEN)</h4>
            <div class="q-block"><p><strong>1.</strong> Bocherens' findings involve measuring complete bones.</p><label><input type="radio" name="rd_q1" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q1" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q1" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>2.</strong> First person to conduct analytical research in a lab.</p><label><input type="radio" name="rd_q2" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q2" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q2" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>3.</strong> Extinct for 25,000 years.</p><label><input type="radio" name="rd_q3" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q3" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q3" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>4.</strong> Remains thought to be dragons.</p><label><input type="radio" name="rd_q4" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q4" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q4" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>5.</strong> Modern grizzlies similar in size to cave bears.</p><label><input type="radio" name="rd_q5" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q5" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q5" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>6.</strong> Neanderthals understood behavior better than modern humans.</p><label><input type="radio" name="rd_q6" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q6" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q6" value="NOT GIVEN"> NOT GIVEN</label></div>
            <h4 style="margin:14px 0 8px;">Questions 7–13 (ONE WORD ONLY)</h4>
            <div class="q-row"><strong>7.</strong> Over 100 ___ <input type="text" id="rd_q7" class="inline-q"></div>
            <div class="q-row"><strong>8.</strong> Prominent ___ <input type="text" id="rd_q8" class="inline-q"></div>
            <div class="q-row"><strong>9.</strong> Provided ___ <input type="text" id="rd_q9" class="inline-q"></div>
            <div class="q-row"><strong>10.</strong> Preferred food: ___ <input type="text" id="rd_q10" class="inline-q"></div>
            <div class="q-row"><strong>11.</strong> Vegetation growth in ___ <input type="text" id="rd_q11" class="inline-q"></div>
            <div class="q-row"><strong>12.</strong> DNA in ___ <input type="text" id="rd_q12" class="inline-q"></div>
            <div class="q-row"><strong>13.</strong> Opportunities to ___ <input type="text" id="rd_q13" class="inline-q"></div>
          `
        },
        {
          part: 2,
          title: "Passage 2: Solving the problem of waste disposal (Questions 14–26)",
          passageHtml: `
            <h3 style="margin-bottom:10px;">Solving the problem of waste disposal</h3>
            <p style="margin-bottom:10px;"><strong>A</strong> Norway and several European countries burn municipal waste. <strong>B</strong> Ted Michaels notes emissions-control technology makes outputs minuscule. <strong>C</strong> Joergen Fenhann and Lars Haltbrekken discuss consumerism and incineration. <strong>D</strong> EU recycling hierarchy and Joan Marc Simon on cradle-to-cradle. <strong>E</strong> Tim Burns on food waste and supermarket shelves. <strong>F</strong> Richard Fisher on electronic waste, business, and government.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 14–19 (Headings i–vii)</h4>
            <div class="q-row"><strong>14.</strong> Paragraph A <select id="rd_q14"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>15.</strong> Paragraph B <select id="rd_q15"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>16.</strong> Paragraph C <select id="rd_q16"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>17.</strong> Paragraph D <select id="rd_q17"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>18.</strong> Paragraph E <select id="rd_q18"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>19.</strong> Paragraph F <select id="rd_q19"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <h4 style="margin:14px 0 8px;">Questions 20–23 (Opinions A–G)</h4>
            <div class="q-row"><strong>20.</strong> Ted Michaels <select id="rd_q20"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
            <div class="q-row"><strong>21.</strong> Joergen Fenhann <select id="rd_q21"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
            <div class="q-row"><strong>22.</strong> Joan Marc Simon <select id="rd_q22"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
            <div class="q-row"><strong>23.</strong> Tim Burns <select id="rd_q23"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
            <h4 style="margin:14px 0 8px;">Questions 24–26 (ONE WORD ONLY)</h4>
            <div class="q-row"><strong>24.</strong> ___ products <input type="text" id="rd_q24" class="inline-q"></div>
            <div class="q-row"><strong>25.</strong> Influence over ___ <input type="text" id="rd_q25" class="inline-q"></div>
            <div class="q-row"><strong>26.</strong> Direction by ___ <input type="text" id="rd_q26" class="inline-q"></div>
          `
        },
        {
          part: 3,
          title: "Passage 3: Mercator — The Map Maker (Questions 27–40)",
          passageHtml: `
            <h3 style="margin-bottom:10px;">Mercator — The Map Maker</h3>
            <p style="margin-bottom:10px;">Gerard Mercator (1512–1594) developed a projection in 1569 for navigation, straightening rhumbs by increasing spacing between lines of latitude away from the equator, causing areal distortion at the polar regions.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 27–34 (TRUE / FALSE / NOT GIVEN)</h4>
            <div class="q-block"><p><strong>27.</strong> Cartographers before Mercator produced separate maps.</p><label><input type="radio" name="rd_q27" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q27" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q27" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>28.</strong> Mercator was critical of contemporaries.</p><label><input type="radio" name="rd_q28" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q28" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q28" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>29.</strong> Great changes of fortune.</p><label><input type="radio" name="rd_q29" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q29" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q29" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>30.</strong> Most published work remains intact.</p><label><input type="radio" name="rd_q30" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q30" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q30" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>31.</strong> Started projection shortly after cosmography.</p><label><input type="radio" name="rd_q31" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q31" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q31" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>32.</strong> Immediately seen as a major breakthrough.</p><label><input type="radio" name="rd_q32" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q32" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q32" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>33.</strong> Accurate areal description.</p><label><input type="radio" name="rd_q33" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q33" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q33" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>34.</strong> Consulted work of various people.</p><label><input type="radio" name="rd_q34" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q34" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q34" value="NOT GIVEN"> NOT GIVEN</label></div>
            <h4 style="margin:14px 0 8px;">Questions 35–40 (NO MORE THAN TWO WORDS)</h4>
            <div class="q-row"><strong>35.</strong> Globe as a ___ map <input type="text" id="rd_q35" class="inline-q"></div>
            <div class="q-row"><strong>36.</strong> Could not be shown as a ___ <input type="text" id="rd_q36" class="inline-q"></div>
            <div class="q-row"><strong>37.</strong> Produced ___ at extremities <input type="text" id="rd_q37" class="inline-q"></div>
            <div class="q-row"><strong>38.</strong> Full width taken up by ___ <input type="text" id="rd_q38" class="inline-q"></div>
            <div class="q-row"><strong>39.</strong> Designed for ___ purposes <input type="text" id="rd_q39" class="inline-q"></div>
            <div class="q-row"><strong>40.</strong> Mapping of ___ <input type="text" id="rd_q40" class="inline-q"></div>
          `
        }
      ],
      answers: {
        1: ["false"], 2: ["not given"], 3: ["true"], 4: ["true"], 5: ["false"], 6: ["not given"],
        7: ["skeletons"], 8: ["skull"], 9: ["shelter"], 10: ["plants"], 11: ["europe"], 12: ["teeth"], 13: ["hibernate"],
        14: ["iv"], 15: ["vii"], 16: ["vi"], 17: ["i"], 18: ["v"], 19: ["ii"],
        20: ["f"], 21: ["c"], 22: ["d"], 23: ["g"],
        24: ["electronic"], 25: ["business"], 26: ["government"],
        27: ["true"], 28: ["not given"], 29: ["true"], 30: ["true"], 31: ["false"], 32: ["false"], 33: ["false"], 34: ["true"],
        35: ["two-dimensional", "2d"], 36: ["straight line"], 37: ["areal distortion"], 38: ["polar regions"], 39: ["navigation"], 40: ["north america"]
      }
    }
  ]
};
```[cite: 5, 6]

Если хочешь, я могу ещё подсказать короткую проверку синтаксиса файла перед коммитом — какую среду используешь (Mac/Terminal или редактор)?
