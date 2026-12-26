const EXAM_DATA = {
  // ==========================================
  // 1. WRITING VARIANTS (1–4)
  // ==========================================
  writingVariants: [
    {
      variantId: "Writing Variant 1",
      task1Text: "The charts below show the reasons of students to study a particular in a UK university in the year 1987 and 2007.\n\nSummarize the information by selecting and reporting the main points and make comparisons where relevant.",
      task1Image: "wt1.png",
      task2Text: "Following exact recipes and using factory-made ingredients is slowly making people lose their natural sense of taste and changing what \"real\" traditional food means. To what extent do you agree or disagree?"
    },
    {
      variantId: "Writing Variant 2",
      task1Text: "The diagram shows the different stages in the production of lead.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      task1Image: "wt2.png",
      task2Text: "Many people think home gardening helps us connect with the environment, while others believe it actually teaches us to control nature instead of truly understanding it. Discuss both views and give your own opinion."
    },
    {
      variantId: "Writing Variant 3",
      task1Text: "The graph below shows the amount of tea and coffee imported by four different countries in tonnes.\n\nSummarize the information by selecting and reporting the main points and make comparisons where relevant.",
      task1Image: "wt3.png",
      task2Text: "The way we design and arrange furniture in our homes has a bigger hidden effect on family power, personal freedom, and loneliness than our social rules and traditions do. To what extent do you agree or disagree?"
    },
    {
      variantId: "Writing Variant 4",
      task1Text: "The bar chart shows the amount of carbon dioxide released into the atmosphere by different income groups in 1990 and 2000. The pie chart shows the percentage of the world's population represented by each income group in 2000.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      task1Image: "wt4.png",
      task2Text: "Today’s obsession with keeping homes completely clean has made it harder for people to accept mess, natural aging, and living alongside nature. Why is this happening, and do the mental downsides outweigh the health benefits?"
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
          <p style="margin-bottom: 12px; color: #475569;"><strong>Questions 1–7:</strong> Complete the table below. Write <strong>NO MORE THAN THREE WORDS AND/OR A NUMBER</strong> for each answer.</p>
          <table style="width:100%; border-collapse:collapse; font-size:15px; margin-bottom:20px; background:#f8fafc;">
            <thead>
              <tr style="background:#e2e8f0;">
                <th colspan="2" style="border:1px solid #cbd5e1; padding:10px; text-align:left; color:#0b1a30;">Details of customer purchase</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px; width:40%;">Lot number</td>
                <td style="border:1px solid #cbd5e1; padding:10px;"><em>Example:</em> <strong>2374</strong></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Reserve price</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">£ <strong>1</strong> <input type="text" id="lis_q1" class="inline-q"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Name of artist</td>
                <td style="border:1px solid #cbd5e1; padding:10px;"><strong>2</strong> <input type="text" id="lis_q2" class="inline-q"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Amount paid</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">£ <strong>3</strong> <input type="text" id="lis_q3" class="inline-q"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Description</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">painting of a <strong>4</strong> <input type="text" id="lis_q4" class="inline-q"> landscape <strong>5</strong> <input type="text" id="lis_q5" class="inline-q"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Width of painting without frame</td>
                <td style="border:1px solid #cbd5e1; padding:10px;"><strong>6</strong> <input type="text" id="lis_q6" class="inline-q"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Width of painting with frame</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">2 metres</td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Height without frame</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">1 metre</td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Height with frame</td>
                <td style="border:1px solid #cbd5e1; padding:10px;"><strong>7</strong> <input type="text" id="lis_q7" class="inline-q"></td>
              </tr>
            </tbody>
          </table>

          <p style="margin-bottom: 12px; color: #475569;"><strong>Questions 8–10:</strong> Complete the table below. Write <strong>NO MORE THAN THREE WORDS AND/OR A NUMBER</strong> for each answer.</p>
          <table style="width:100%; border-collapse:collapse; font-size:15px; background:#f8fafc;">
            <thead>
              <tr style="background:#e2e8f0;">
                <th colspan="2" style="border:1px solid #cbd5e1; padding:10px; text-align:left; color:#0b1a30;">Customer details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px; width:40%;">Name</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">Mrs. <strong>8</strong> <input type="text" id="lis_q8" class="inline-q"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Address</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">Charlton Manor, Kingston Village<br>Post Code: <strong>9</strong> <input type="text" id="lis_q9" class="inline-q"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:10px;">Requested delivery date</td>
                <td style="border:1px solid #cbd5e1; padding:10px;">(Day: Tuesday) <strong>10</strong> <input type="text" id="lis_q10" class="inline-q"></td>
              </tr>
            </tbody>
          </table>
        `
      },
      {
        part: 2,
        title: "Part 2: Questions 11–20",
        html: `
          <p style="margin-bottom:10px; font-weight:bold;">Questions 11–15: Label the map below. Write the correct letter, A–G, next to questions 11–15.</p>
          <div style="margin-bottom:14px; text-align:center;">
            <img src="triton-map.png" alt="Triton Museum of Art Map" style="max-width:100%; height:auto; border:1px solid #cbd5e1; border-radius:4px;">
          </div>
          <div class="q-row"><strong>11.</strong> Cloakroom <select id="lis_q11"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>12.</strong> Permanent Collection Gallery <select id="lis_q12"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>13.</strong> Storage Room <select id="lis_q13"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>14.</strong> Cowell Room <select id="lis_q14"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
          <div class="q-row"><strong>15.</strong> Staffroom and Kitchen <select id="lis_q15"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>

          <p style="margin:18px 0 10px; font-weight:bold;">Questions 16–20: Choose the correct letter, A, B or C.</p>
          <div class="q-block"><p><strong>16.</strong> All museum patrons</p>
            <label><input type="radio" name="lis_q16" value="A"> A. receive advance information about events.</label>
            <label><input type="radio" name="lis_q16" value="B"> B. have a discount on entry to the museum.</label>
            <label><input type="radio" name="lis_q16" value="C"> C. can take one non-paying guest into the museum.</label>
          </div>
          <div class="q-block"><p><strong>17.</strong> The Masked Ball</p>
            <label><input type="radio" name="lis_q17" value="A"> A. is an annual event.</label>
            <label><input type="radio" name="lis_q17" value="B"> B. will be held on New Year's Day.</label>
            <label><input type="radio" name="lis_q17" value="C"> C. will be a unique event.</label>
          </div>
          <div class="q-block"><p><strong>18.</strong> Details of the Masked Ball</p>
            <label><input type="radio" name="lis_q18" value="A"> A. have yet to be confirmed.</label>
            <label><input type="radio" name="lis_q18" value="B"> B. have been finalised.</label>
            <label><input type="radio" name="lis_q18" value="C"> C. may be provided on request.</label>
          </div>
          <div class="q-block"><p><strong>19.</strong> Certain events at the Garden Party are</p>
            <label><input type="radio" name="lis_q19" value="A"> A. more expensive than others.</label>
            <label><input type="radio" name="lis_q19" value="B"> B. liable to cancellation.</label>
            <label><input type="radio" name="lis_q19" value="C"> C. almost fully booked.</label>
          </div>
          <div class="q-block"><p><strong>20.</strong> The forthcoming artistic events feature</p>
            <label><input type="radio" name="lis_q20" value="A"> A. newcomers to the art world.</label>
            <label><input type="radio" name="lis_q20" value="B"> B. established artists.</label>
            <label><input type="radio" name="lis_q20" value="C"> C. a mixture of new and established artists.</label>
          </div>
        `
      },
      {
        part: 3,
        title: "Part 3: Questions 21–30",
        html: `
          <p style="margin-bottom:10px; font-weight:bold;">Questions 21–25: Choose the correct letter, A, B or C.</p>
          <div class="q-block"><p><strong>21.</strong> 'Outsider art' is created by artists who</p>
            <label><input type="radio" name="lis_q21" value="A"> A. lack formal art training.</label>
            <label><input type="radio" name="lis_q21" value="B"> B. have a formal background in art.</label>
            <label><input type="radio" name="lis_q21" value="C"> C. make a living from their work.</label>
          </div>
          <div class="q-block"><p><strong>22.</strong> The art critic believes that</p>
            <label><input type="radio" name="lis_q22" value="A"> A. the definition of 'art' is very flexible.</label>
            <label><input type="radio" name="lis_q22" value="B"> B. there is a common perception of what constitutes 'art'.</label>
            <label><input type="radio" name="lis_q22" value="C"> C. in theory, quality art can be produced by anyone.</label>
          </div>
          <div class="q-block"><p><strong>23.</strong> According to the art critic, good art</p>
            <label><input type="radio" name="lis_q23" value="A"> A. relies more on talent than skill.</label>
            <label><input type="radio" name="lis_q23" value="B"> B. requires an equal combination of talent and skill.</label>
            <label><input type="radio" name="lis_q23" value="C"> C. requires significant skill.</label>
          </div>
          <div class="q-block"><p><strong>24.</strong> Usually the public</p>
            <label><input type="radio" name="lis_q24" value="A"> A. is unimpressed by outsider art.</label>
            <label><input type="radio" name="lis_q24" value="B"> B. has little knowledge of outsider artists.</label>
            <label><input type="radio" name="lis_q24" value="C"> C. only appreciates large-scale works of art.</label>
          </div>
          <div class="q-block"><p><strong>25.</strong> The works of Nek Chand and Ferdinand Cheval</p>
            <label><input type="radio" name="lis_q25" value="A"> A. impress most due to their size.</label>
            <label><input type="radio" name="lis_q25" value="B"> B. were created without official consent.</label>
            <label><input type="radio" name="lis_q25" value="C"> C. were inspired by a romantic idea.</label>
          </div>

          <p style="margin:18px 0 10px; font-weight:bold;">Questions 26–30: What does Jake say about the following? Write the correct letter, A, B or C, next to questions 26–30.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; padding:12px; border-radius:4px; font-size:13px; margin-bottom:14px; line-height:1.7;">
            <strong>A.</strong> are overrated<br>
            <strong>B.</strong> lack skill<br>
            <strong>C.</strong> have popular appeal
          </div>
          <div class="q-row"><strong>26.</strong> modern painters <select id="lis_q26"><option value="">--</option><option>A</option><option>B</option><option>C</option></select></div>
          <div class="q-row"><strong>27.</strong> outsider artists <select id="lis_q27"><option value="">--</option><option>A</option><option>B</option><option>C</option></select></div>
          <div class="q-row"><strong>28.</strong> Renaissance artists <select id="lis_q28"><option value="">--</option><option>A</option><option>B</option><option>C</option></select></div>
          <div class="q-row"><strong>29.</strong> Impressionist artists <select id="lis_q29"><option value="">--</option><option>A</option><option>B</option><option>C</option></select></div>
          <div class="q-row"><strong>30.</strong> modern sculptors <select id="lis_q30"><option value="">--</option><option>A</option><option>B</option><option>C</option></select></div>
        `
      },
      {
        part: 4,
        title: "Part 4: Questions 31–40",
        html: `
          <p style="margin-bottom: 12px; color: #475569;"><strong>Questions 31–35:</strong> Complete the notes below. Write <strong>NO MORE THAN THREE WORDS</strong> for each answer.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:18px; line-height:2.2; font-size:15px; margin-bottom:18px;">
            <h4 style="margin-bottom:8px; color:#0b1a30;">Animal Art</h4>
            <div>• Despite the rather <strong>31</strong> <input type="text" id="lis_q31" class="inline-q"> animal paintings are nevertheless impressive.</div>
            <div>• However, <strong>32</strong> <input type="text" id="lis_q32" class="inline-q"> such artworks are considered rather primitive.</div>
            <div>• Whilst we might expect apes, <strong>33</strong> <input type="text" id="lis_q33" class="inline-q"> to have some artistic talent, other animal species do, too.</div>
            <div>• Recently, an inter-species exhibition of animal art was held <strong>34</strong> <input type="text" id="lis_q34" class="inline-q"> such a phenomenon.</div>
            <div>• Animals, though, tend to adopt an abstract rather than a <strong>35</strong> <input type="text" id="lis_q35" class="inline-q"> to art.</div>
          </div>

          <p style="margin-bottom: 12px; color: #475569;"><strong>Questions 36–40:</strong> Complete the sentences below. Write <strong>NO MORE THAN TWO WORDS</strong> for each answer.</p>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:18px; line-height:2.2; font-size:15px;">
            <div><strong>36.</strong> Today, animal artists are no longer such <input type="text" id="lis_q36" class="inline-q"> as they once were.</div>
            <div><strong>37.</strong> Art equipment and tools need to be species- <input type="text" id="lis_q37" class="inline-q"> in order for animals to be creative.</div>
            <div><strong>38.</strong> It would seem that Man and animals share <input type="text" id="lis_q38" class="inline-q"> than at first thought.</div>
            <div><strong>39.</strong> Some animal artworks may, however, be the result of <input type="text" id="lis_q39" class="inline-q">.</div>
            <div><strong>40.</strong> Sceptics are probably best advised, though, to maintain an <input type="text" id="lis_q40" class="inline-q"> when it comes to animal art.</div>
          </div>
        `
      }
    ],
    answers: {
      1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [],
      11: [], 12: [], 13: [], 14: [], 15: [], 16: [], 17: [], 18: [], 19: [], 20: [],
      21: [], 22: [], 23: [], 24: [], 25: [], 26: [], 27: [], 28: [], 29: [], 30: [],
      31: [], 32: [], 33: [], 34: [], 35: [], 36: [], 37: [], 38: [], 39: [], 40: []
    }
  },

  // ==========================================
  // 3. READING VARIANTS (FULL TEXTS & ANSWERS)
  // ==========================================
  readingVariants: [
    // --- READING VARIANT 1: Amundsen / TV / Mercator ---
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
            <h4 style="margin-bottom:8px;">Questions 1–7</h4>
            <p style="margin-bottom:10px; font-size:13px; color:#475569;">Do the following statements agree with the information given in Reading Passage 1?<br>Choose <strong>TRUE</strong>, <strong>FALSE</strong>, or <strong>NOT GIVEN</strong>.</p>
            <div class="q-block"><p><strong>1.</strong> Amundsen first gained fame for travelling on foot from the Atlantic to the Pacific.</p><label><input type="radio" name="rd_q1" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q1" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q1" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>2.</strong> Amundsen had met Captain Scott on a previous expedition.</p><label><input type="radio" name="rd_q2" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q2" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q2" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>3.</strong> When Amundsen and his team set out in September, the weather conditions were good.</p><label><input type="radio" name="rd_q3" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q3" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q3" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>4.</strong> Amundsen realised that it was unwise to continue with the expedition in September.</p><label><input type="radio" name="rd_q4" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q4" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q4" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>5.</strong> Amundsen's second attempt to reach the South Pole took a different route from the first.</p><label><input type="radio" name="rd_q5" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q5" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q5" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>6.</strong> Amundsen left a letter at the South Pole intended only for Scott.</p><label><input type="radio" name="rd_q6" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q6" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q6" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>7.</strong> The food left by Amundsen and his men was useful for Scott.</p><label><input type="radio" name="rd_q7" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q7" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q7" value="NOT GIVEN"> NOT GIVEN</label></div>

            <h4 style="margin:14px 0 8px;">Questions 8–13</h4>
            <p style="margin-bottom:10px; font-size:13px; color:#475569;">Complete the table below. Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.</p>
            <table style="width:100%; border-collapse:collapse; font-size:13px; line-height:1.6;">
              <thead>
                <tr style="background:#f1f5f9;">
                  <th style="border:1px solid #cbd5e1; padding:8px; text-align:left;"></th>
                  <th style="border:1px solid #cbd5e1; padding:8px; text-align:left;">Amundsen</th>
                  <th style="border:1px solid #cbd5e1; padding:8px; text-align:left;">Scott</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:8px;"><strong>Transport</strong></td>
                  <td style="border:1px solid #cbd5e1; padding:8px;">• used dogs and sledges for carrying supplies<br>• used <strong>8</strong> <input type="text" id="rd_q8" class="inline-q" style="width:110px;"> for their own transport</td>
                  <td style="border:1px solid #cbd5e1; padding:8px;">• used ponies (which needed to have their food carried)<br>• used motor sledges (which needed fuel and <strong>9</strong> <input type="text" id="rd_q9" class="inline-q" style="width:110px;">)</td>
                </tr>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:8px;"><strong>Food depots</strong></td>
                  <td style="border:1px solid #cbd5e1; padding:8px;">• many food depots clearly marked with stones and <strong>10</strong> <input type="text" id="rd_q10" class="inline-q" style="width:110px;"><br>• plenty of food</td>
                  <td style="border:1px solid #cbd5e1; padding:8px;">• fewer food depots, with food providing insufficient calories and lacking important <strong>11</strong> <input type="text" id="rd_q11" class="inline-q" style="width:110px;"></td>
                </tr>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:8px;"><strong>General outlook</strong></td>
                  <td style="border:1px solid #cbd5e1; padding:8px;">• <strong>12</strong> <input type="text" id="rd_q12" class="inline-q" style="width:110px;"> was not regarded as an acceptable option</td>
                  <td style="border:1px solid #cbd5e1; padding:8px;">• <strong>13</strong> <input type="text" id="rd_q13" class="inline-q" style="width:110px;"> was seen as the most important personal quality</td>
                </tr>
              </tbody>
            </table>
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
            <h4 style="margin-bottom:8px;">Questions 14–19</h4>
            <p style="margin-bottom:10px; font-size:13px; color:#475569;">Reading Passage 2 has eight sections, A–H. Which section contains the following information?</p>
            <div class="q-row"><strong>14.</strong> The reason for a delay between the initial idea for an electronic television and its production <select id="rd_q14"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>15.</strong> An explanation of how professional entertainers agreed to appear on television <select id="rd_q15"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>16.</strong> Some examples of the social effects of television broadcasts <select id="rd_q16"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>17.</strong> Reference to the confidential nature of certain research <select id="rd_q17"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>18.</strong> The reason for the termination of mechanical television broadcasting <select id="rd_q18"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>
            <div class="q-row"><strong>19.</strong> The reason for a long period of inactivity in British television broadcasting <select id="rd_q19"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>

            <h4 style="margin:14px 0 8px;">Questions 20–23</h4>
            <p style="margin-bottom:8px; font-size:13px; color:#475569;">Look at the following researchers and the list of activities below. Match each researcher with the correct activity, A–E.</p>
            <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:12px;border-radius:4px;font-size:13px;margin-bottom:12px;line-height:1.7;">
              <strong>A.</strong> Was involved in both the technical aspects and the content of television<br>
              <strong>B.</strong> Published an academic paper suggesting an application for a fellow scientist's invention<br>
              <strong>C.</strong> Was influenced by research into public expectations of television<br>
              <strong>D.</strong> Headed a team with experience of sound technology<br>
              <strong>E.</strong> Was given financial support to carry out scientific investigations
            </div>
            <div class="q-row"><strong>20.</strong> A A Campbell Swinton <select id="rd_q20"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>
            <div class="q-row"><strong>21.</strong> Vladimir Zworykin <select id="rd_q21"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>
            <div class="q-row"><strong>22.</strong> John L Baird <select id="rd_q22"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>
            <div class="q-row"><strong>23.</strong> Isaac Schoenberg <select id="rd_q23"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option></select></div>

            <h4 style="margin:14px 0 8px;">Questions 24–26</h4>
            <p style="margin-bottom:8px; font-size:13px; color:#475569;">Complete the sentences below. Choose <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> from the passage for each answer.</p>
            <div class="q-row"><strong>24.</strong> In the first few years of broadcasting, the price of a television could be similar to that of a <input type="text" id="rd_q24" class="inline-q"></div>
            <div class="q-row"><strong>25.</strong> At first, good television reception could not be obtained further than approximately <input type="text" id="rd_q25" class="inline-q"> from the studio.</div>
            <div class="q-row"><strong>26.</strong> <input type="text" id="rd_q26" class="inline-q"> was the second city in Britain to establish television studios.</div>
          `
        },
        {
          part: 3,
          title: "Passage 3: Mercator — The Map Maker (Questions 27–40)",
          passageHtml: `
            <h3 style="margin-bottom:12px;">Mercator — The Map Maker</h3>
            <p style="margin-bottom:10px;">Maps codify the miracle of existence. And the man who wrote the codes for the maps we use today was Gerard Mercator, a cobbler's son born 500 years ago on a muddy floodplain in northern Europe.</p>
            <p style="margin-bottom:10px;">Mercator was a humble man with a universal vision. In his own time he was 'the prince of modern geographers', his depictions of the planet and its regions unsurpassed in accuracy, clarity and consistency. More recently, he was crowned by the American scholar Robert W. Karrow as 'the first modern, scientific cartographer'. Where his predecessors had adopted a piecemeal approach to cartography, Mercator sought to wrap the world in systematic overlapping maps. Along the way he erected a number of historic milestones. He participated in the naming and mapping of 'America', he constructed the two most important globes of the 16th century, and the title of his pioneering 'modern geography', the Atlas, became the standard term for a volume of maps. Mercator also devised a new method — 'a projection' — of converting the spherical world into a two-dimensional map.</p>
            <p style="margin-bottom:10px;">Mercator was born in 1512 and died in 1594. His world was one of military conflict, social upheaval, religious revolution — and geographical discovery. He was ten years old when the survivors of the world's first circumnavigation returned to Spain in their leaking caravel. No better example is required of genius arising from turmoil. He knew poverty, plague, war and persecution. He was imprisoned for his ideas yet patronised by an emperor. His life was one of brilliant breakthroughs and abrupt reversals. In its telling, his is the story of the poor boy made good: the pauper who embraced the world, found fame, faced death, yet triumphed through fortitude. Variously described by his peers as honest, calm, candid, sincere and peaceable, Mercator wore an aura of calm in troubled times. His attitude to his geographical calling was described by his friend and neighbour, William Ghim, as 'indefatigable'. Some 40 or so of Mercator's letters have survived, together with examples of virtually all of his printed maps and globes.</p>
            <p style="margin-bottom:10px;">Mercator's most significant work was a project of cosmic proportions. A multi-part cosmography, the work would include a section on astronomy, a chronology of world events and a modern geography, which would eventually contain over 100 maps. Before he commenced the great work, Mercator produced in 1569 an enormous world map on a new projection. His method for converting the spherical globe into a two-dimensional map helped to solve the greatest cartographic riddle of the day: how could the course of a ship following a constant compass bearing be represented as a straight line on a map which had been constructed on a grid of latitude and longitude?</p>
            <p style="margin-bottom:10px;">Mercator's solution was to progressively increase the space between his lines of latitude, away from the equator. The effect was to straighten the lines of constant compass bearing (also known as rhumbs or loxodromes). Unfortunately, straightening the rhumbs caused areal* distortion: at the map's northern and southern extremities, the polar regions occupied the full width of the map, while North America appeared to fill half the circumference of the world.</p>
            <p style="margin-bottom:10px;">Few of Mercator's contemporaries understood what he was up to, despite the map's title explaining that it was intended 'for use in navigation'. Mercator knew that his projection was unsuitable as an areal description of the world, but it would be several decades before the map's true navigational value would be recognised.</p>
            <p style="margin-bottom:10px;">Meanwhile, Mercator was marshalling and editing all the geographical data he needed for his modern regional maps of the world. His sources were wide-ranging and multitudinous, including an imperial physician in Vienna and his competitor, the Viceroy of Holstein. He was still working on these maps when he died. The great cosmography that Mercator had already titled 'Atlas' would never be finished.</p>
            <p style="margin-bottom:10px;">In the Atlas, Mercator had embodied the principles of future mapmaking: his italic lettering, his identical map overlaps, his complete coverage of regions at more than one scale, his consistent use of grids of latitude and longitude, his singular editorial control, were all adopted as cartographic standards. 'Atlas', the cosmography, became 'atlas', the (Oxford English Dictionary) term for 'a collection of maps in a volume.'</p>
            <p style="margin-bottom:10px;">The projection assumed a life of its own. So powerful a cartographic tool did it become that Mercator the man became subsumed by his own device. By the 20th century, Mercator's Projection had been adopted by state cartographers to map the land that he had named 'North America'. In 1938, Mercator's Projection was selected by the Ordnance Survey to map Britain anew. And in 1974, the American cartographer Alden P. Colvocoresses used the Space Oblique Mercator Projection for the first satellite map of the USA. When the Jet Propulsion Laboratory sent Mariner 8 and Mariner 9 to map Mars, they undertook their Martian cartography on a standard Mercator Projection. One by one, the mappable orbs of our solar system are appearing on the worldwide web, flattened for our screens according to Mercator's cartographic principles.</p>
            <p style="margin-bottom:10px;">Mercator's Projection succeeded in reconciling the sphere and the plane, while his Atlas enveloped the world with an integrated system of maps.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 27–34</h4>
            <p style="margin-bottom:10px; font-size:13px; color:#475569;">Do the following statements agree with the information given in Reading Passage 3?<br>Choose <strong>TRUE</strong>, <strong>FALSE</strong>, or <strong>NOT GIVEN</strong>.</p>
            <div class="q-block"><p><strong>27.</strong> Cartographers before Mercator had tended to produce separate, individual maps.</p><label><input type="radio" name="rd_q27" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q27" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q27" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>28.</strong> Mercator was critical of the work of his contemporaries.</p><label><input type="radio" name="rd_q28" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q28" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q28" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>29.</strong> During his life, Mercator experienced great changes of fortune.</p><label><input type="radio" name="rd_q29" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q29" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q29" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>30.</strong> Most of Mercator's published work remains intact today.</p><label><input type="radio" name="rd_q30" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q30" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q30" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>31.</strong> Mercator started work on his projection shortly after embarking on his cosmography.</p><label><input type="radio" name="rd_q31" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q31" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q31" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>32.</strong> Mercator's Projection was immediately seen as a major breakthrough.</p><label><input type="radio" name="rd_q32" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q32" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q32" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>33.</strong> Mercator produced an accurate areal description of the world.</p><label><input type="radio" name="rd_q33" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q33" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q33" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>34.</strong> Mercator consulted the work of various people when producing his maps.</p><label><input type="radio" name="rd_q34" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q34" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q34" value="NOT GIVEN"> NOT GIVEN</label></div>

            <h4 style="margin:14px 0 8px;">Questions 35–40</h4>
            <p style="margin-bottom:8px; font-size:13px; color:#475569;">Complete the notes below. Choose <strong>NO MORE THAN TWO WORDS</strong> from the passage for each answer.</p>
            <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:16px; line-height:2.1; font-size:14px;">
              <h4 style="margin-bottom:6px; color:#0b1a30;">Mercator's Projection</h4>
              <div><strong>His aim:</strong> His attempt to represent the globe as a <strong>35</strong> <input type="text" id="rd_q35" class="inline-q"> map.</div>
              <div><strong>Problem:</strong> When sailors used a map based on lines of latitude and longitude and kept to a constant compass bearing, the course of the ship could not be shown as a <strong>36</strong> <input type="text" id="rd_q36" class="inline-q"> on a map.</div>
              <div><strong>Solution:</strong> To increase the space separating the lines of latitude, the further they are from the equator.</div>
              <div><strong>Result:</strong> When Mercator straightened the 'rhumbs' as intended, this produced <strong>37</strong> <input type="text" id="rd_q37" class="inline-q"> at the northern and southern extremities, with the full width of the map being taken up by the <strong>38</strong> <input type="text" id="rd_q38" class="inline-q">.</div>
              <div><strong>Original intention:</strong> Mercator originally designed the map for <strong>39</strong> <input type="text" id="rd_q39" class="inline-q"> purposes.</div>
              <div><strong>Uses up to the present day:</strong> Various uses including the mapping of <strong>40</strong> <input type="text" id="rd_q40" class="inline-q"> by state cartographers. Also used to portray planets in our solar system on the web.</div>
            </div>
          `
        }
      ],
      answers: {
        1: ["false"], 2: ["not given"], 3: ["false"], 4: ["true"], 5: ["not given"], 6: ["false"], 7: ["true"],
        8: ["skis"], 9: ["maintenance"], 10: ["flags"], 11: ["vitamins"], 12: ["failure"], 13: ["character"],
        14: ["b"], 15: ["d"], 16: ["h"], 17: ["c"], 18: ["f"], 19: ["g"],
        20: ["b"], 21: ["e"], 22: ["a"], 23: ["d"],
        24: ["car", "small car", "a small car"], 25: ["30 miles", "30miles", "thirty miles"], 26: ["birmingham"],
        27: ["true"], 28: ["not given"], 29: ["true"], 30: ["true"], 31: ["false"], 32: ["false"], 33: ["false"], 34: ["true"],
        35: ["two-dimensional", "two dimensional", "a two-dimensional"],
        36: ["straight line", "a straight line"],
        37: ["areal distortion", "the areal distortion"],
        38: ["polar regions", "the polar regions"],
        39: ["navigation", "navigational"],
        40: ["north america", "america"]
      }
    },

    // --- READING VARIANT 2: Cave Bear / Waste Disposal / Mercator ---
    {
      variantId: "Reading Variant 2",
      passages: [
        {
          part: 1,
          title: "Passage 1: The Extinction of Cave Bear (Questions 1–13)",
          passageHtml: `
            <h3 style="margin-bottom:10px;">The Extinction of Cave Bear</h3>
            <p style="margin-bottom:12px;">Hervé Bocherens, an evolutionary biologist at the University of Tubingen, Germany, says his colleagues and his research methods are a little “crude.” He dissolves 30,000-year-old animal bones in hydrochloric acid, which is strong enough to burn through metal, soaks the bone solution in lye, cooks it at about 200 degrees Fahrenheit, and freeze-dries it until what’s left is a speck of powder weighing less than one one-hundredth of an ounce. The method may be harsh, but the yield is precious—the biography of a cave bear as told through its chemical components.</p>
            <p style="margin-bottom:12px;">Bocherens is at the forefront of research on the bear, a European species that died out 25,000 years ago. People have been excavating cave bear remains for hundreds of years—in the Middle Ages, the massive skulls were attributed to dragons—but the past decade has seen a burst of discoveries about how the bears lived and why they became extinct. An abundance of bones has been found from Spain to Romania in caves where the animals once hibernated.</p>
            <p style="margin-bottom:12px;">“Caves are good places to preserve bones, and cave bears had the good sense to die there,” Bocherens says.</p>
            <p style="margin-bottom:12px;">Along with mammoths, lions, and woolly rhinos, cave bears (Ursus spelaeus) were once among Europe’s most impressive creatures. Males weighed up to 1,500 pounds—50% more than the largest modern grizzly bears. Cave bears had wider heads than today’s bears and powerful shoulders and forelimbs. But the relationship between humans and cave bears has been mysterious. Were humans prey for the bears, or predators? Were bears the object of worship or fear?</p>
            <p style="margin-bottom:12px;">Initially, cave bears shared the continent of Europe more than 100,000 years ago with Neanderthals, a primitive species of humans. Modern humans arrived in Europe about 40,000 years ago and were soon aware of the bears. They painted images of the animals on cave walls and carved their likeness in fragments of mammoth tusk. The walls of France’s Chauvet Cave are painted with lions, hyenas, and bears. Dating back 32,000 years, these are perhaps the oldest paintings in the world.</p>
            <p style="margin-bottom:12px;">The painters weren’t the cave’s only occupants: the floor is covered with 150 cave bear skeletons, and its soft clay still holds paw prints. Most dramatically, a cave bear skull was perched on a stone slab in the center of one chamber, placed deliberately by some long-gone cave inhabitant.</p>
            <p style="margin-bottom:12px;">“There’s no way to tell if it was just curiosity that made someone put a skull on the rock, or if it had religious significance,” says Bocherens.</p>
            <h4 style="margin:14px 0 8px;">A Discovery in Germany</h4>
            <p style="margin-bottom:12px;">Another discovery, hundreds of miles to the east of Chauvet, would shed light on the relationship between cave bears and humans. The Swabian Jura is a limestone plateau in southwestern Germany that is riddled with caves. A steel gate guards the Hohle Fels cave from vandals and curiosity-seekers. Floodlights in the cave’s main chamber illuminate the ceiling, vaulted like a cathedral above 5,000 square feet of floor space.</p>
            <p style="margin-bottom:12px;">Long ago, as shown by the bones and tools that archaeologists have found, cave bears and human beings sought shelter here from winter weather.</p>
            <p style="margin-bottom:12px;">In 2000, University of Tubingen paleobiologist Susanne Munzel unearthed a bear vertebra with a tiny triangular piece of flint embedded in it. The flint was likely a broken spear point—hard evidence of a successful bear hunt 29,000 years ago. Munzel also found bear bones that had clearly been scraped by stone tools. Evidence for bears being a food source for early humans was shown by cut marks on skulls and leg bones where the flesh had been cut away. Many of the bones were from baby bears, perhaps caught while hibernating.</p>
            <h4 style="margin:14px 0 8px;">Why Did Cave Bears Go Extinct?</h4>
            <p style="margin-bottom:12px;">Cave bears disappeared not long after humans spread throughout Europe, and one theory is that hunting led to the bears’ extinction. Hervé Bocherens’ test tubes may hold the clues. Running his white powder through a mass spectrometer, he identifies different isotopes, or chemical forms, of elements such as carbon and nitrogen that reflect what the bears were eating and how quickly they grew.</p>
            <p style="margin-bottom:12px;">After studying hundreds of bones from dozens of sites in Europe, Bocherens has found that cave bears ate mainly plants. This would have made bears particularly vulnerable to the last Ice Age, which began around 30,000 years ago. This Ice Age shortened or eliminated growing seasons and altered the distribution of plant species across Europe.</p>
            <p style="margin-bottom:12px;">Cave bears began to move from their old territories, according to a DNA analysis of teeth found near the Danube River. The cave bear population there was relatively stable, with the same genetic patterns showing up generation after generation. But about 28,000 years ago, newcomers with different DNA patterns arrived—a possible sign of hungry bears suddenly on the move.</p>
            <p style="margin-bottom:12px;">But changes in the climate can’t be solely to blame for the bears’ extinction. According to the latest study by Erik Trinkaus and his colleagues at the Max Planck Institute, cave bear populations began a long, slow decline 50,000 years ago—well before the climate began to change.</p>
            <p style="margin-bottom:12px;">The new study supports a different explanation for the cave bears’ demise. As Neanderthals and then a growing population of modern humans moved into the caves of Europe, cave bears had fewer safe places to hibernate. An acute housing shortage may have been the final blow for these magnificent beasts.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 1–6</h4>
            <p style="margin-bottom:10px; font-size:13px; color:#475569;">Do the following statements agree with the information given in Reading Passage 1?<br>Choose <strong>TRUE</strong>, <strong>FALSE</strong>, or <strong>NOT GIVEN</strong>.</p>
            <div class="q-block"><p><strong>1.</strong> Bocherens’ findings on cave bears involve measuring the length of complete bones.</p><label><input type="radio" name="rd_q1" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q1" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q1" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>2.</strong> Bocherens was the first person to conduct analytical research on cave bears in a laboratory.</p><label><input type="radio" name="rd_q2" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q2" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q2" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>3.</strong> Cave bears have been extinct for 25,000 years.</p><label><input type="radio" name="rd_q3" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q3" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q3" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>4.</strong> At one time, people thought the excavated remains of bears were those of dragons.</p><label><input type="radio" name="rd_q4" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q4" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q4" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>5.</strong> Modern grizzly bears are similar in size to cave bears.</p><label><input type="radio" name="rd_q5" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q5" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q5" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>6.</strong> Neanderthals understood cave bear behavior better than modern humans did.</p><label><input type="radio" name="rd_q6" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q6" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q6" value="NOT GIVEN"> NOT GIVEN</label></div>

            <h4 style="margin:14px 0 8px;">Questions 7–13</h4>
            <p style="margin-bottom:10px; font-size:13px; color:#475569;">Complete the notes below. Choose <strong>ONE WORD ONLY</strong> from the passage for each answer.</p>
            <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:16px; line-height:2.1; font-size:14px;">
              <h4 style="margin-bottom:6px; color:#0b1a30;">Research into the existence and disappearance of cave bears</h4>
              <div><strong>Evidence from the Chauvet Cave in France</strong></div>
              <div>• Paintings on the walls include bears.</div>
              <div>• Over a hundred <strong>7</strong> <input type="text" id="rd_q7" class="inline-q"> of cave bears together with paw prints were found on the floor of the cave.</div>
              <div>• The <strong>8</strong> <input type="text" id="rd_q8" class="inline-q"> of a cave bear was found in a prominent position in the cave.</div>
              <div style="margin-top:8px;"><strong>Evidence from the Hohle Fels Cave in the Swabian Jura in Germany</strong></div>
              <div>• Bones and tools found in the cave indicate it provided <strong>9</strong> <input type="text" id="rd_q9" class="inline-q"> for both bears and humans.</div>
              <div style="margin-top:8px;"><strong>Susanne Munzel’s Findings</strong></div>
              <div>• A spear point in the vertebra of a bear indicates that a hunt had taken place.</div>
              <div>• Marks on the bones of bears indicate the removal of flesh.</div>
              <div style="margin-top:8px;"><strong>Hervé Bocherens’ Findings</strong></div>
              <div>• Isotopes from the bones indicate that <strong>10</strong> <input type="text" id="rd_q10" class="inline-q"> were the cave bears’ preferred food.</div>
              <div style="margin-top:8px;"><strong>Factors Leading to the Disappearance of the Cave Bear</strong></div>
              <div><em>Climate Change</em></div>
              <div>• The Ice Age changed vegetation growth in <strong>11</strong> <input type="text" id="rd_q11" class="inline-q">.</div>
              <div>• Bears were forced to migrate.</div>
              <div>• Support for the above explanation comes from a study of changes in the DNA in the <strong>12</strong> <input type="text" id="rd_q12" class="inline-q"> of the population of cave bears near the Danube River at this time.</div>
              <div><em>Human Population Expansion</em></div>
              <div>• Competition from Neanderthals and modern humans for caves may have reduced opportunities for cave bears to <strong>13</strong> <input type="text" id="rd_q13" class="inline-q">.</div>
            </div>
          `
        },
        {
          part: 2,
          title: "Passage 2: Solving the problem of waste disposal (Questions 14–26)",
          passageHtml: `
            <h3 style="margin-bottom:6px;">Solving the problem of waste disposal</h3>
            <p style="font-style:italic; color:#475569; margin-bottom:12px;">With the amount of rubbish being produced around the world increasing, Mark Rowe asks whether a new generation of incineration plants can help to solve the problem</p>
            <p style="margin-bottom:10px;"><strong>A</strong> For many years, burning rubbish has been portrayed as the lazy option when it comes to dealing with the problem of waste disposal, since it sends toxic fumes into the air and appears to support a consumerist, throwaway society. Norway, however, appears to be burning its way through a sizeable chunk of Europe's municipal waste, using the heat created by this process to warm and power homes in many of its cities. Norway isn't alone: Germany, Sweden, Belgium and the Netherlands all burn significant quantities of rubbish, and across Europe there are 420 plants burning municipal waste. With Europe dumping 150 million tonnes of rubbish into landfill every year, there would seem to be limitless supply.</p>
            <p style="margin-bottom:10px;"><strong>B</strong> Those who support burning waste say that a new generation of incinerators has made it a more attractive option. Filters and scrubbing mechanisms now capture harmful substances such as mercury, hydrochloric acid and heavy metals. According to Ted Michaels, president of the US-based Energy Recovery Centre, 'There has been constant evolution in combustion engineering and emissions-control technology, and the output from these facilities is now minuscule.' Above all, however, supporters say that incineration is the only way of preventing the long-term impacts of landfill. In ten years' time, says the World Bank, humans will be generating 2.2 billion tonnes of solid waste per year. Advocates see incineration as a practical way to deal swiftly with an immediate problem.</p>
            <p style="margin-bottom:10px;"><strong>C</strong> Levels of waste generation vary hugely around the world. 'It's a problem for the developed nations,' says Joergen Fenhann, a senior scientist working with the UN Environment Programme in Denmark. 'The more you develop, the more you produce, buy and throw away.' But the growth of incineration hasn't been universally welcomed. Lars Haltbrekken, chairman of Friends of the Earth in Norway, is concerned that incineration plants appear to generate demand for their services. 'The problem in Norway,' he explains, 'is that we have built too many waste-burning factories. So we've ended up importing waste from other countries. If you look at this from a very narrow perspective, it is, of course, better for the climate to burn rubbish from the UK rather than leave it in landfill there,' he continues. 'But from a broader perspective, it's a lazy way of getting rid of waste; you don't stimulate the goals of reducing, reusing and recycling.'</p>
            <p style="margin-bottom:10px;"><strong>D</strong> Incineration is also at odds with EU policy, which promotes a 'recycling hierarchy': ideally, we simply produce less waste in the first place; failing that, we reuse objects more; the next best option is recycling; only then should we consider incineration, while dumping in landfill is the last resort. Dealing with the problem of waste disposal involves tracing the whole process that takes the material from its inception to landfill. We used to call this the 'cradle-to-grave' life cycle; now, the talk is of 'cradle to cradle' and an even more comprehensive concept known as 'zero waste'. 'The philosophy of cradle to cradle is about designing products that are actually good for the environment at the end of their life,' says Joan Marc Simon, European spokesman for the environmental movement GAIA. 'You design a bottle that contains no toxins, is fully recyclable and requires the minimum amount of energy.' As Simon points out, however, without the right mechanisms in place, 'nothing guarantees that this bottle will end up being properly collected and treated in the appropriate recycling facility'.</p>
            <p style="margin-bottom:10px;"><strong>E</strong> Tim Burns, policy manager at Keep Britain Tidy, says, 'In the UK alone, people waste 10 billion tonnes of food every year. You can argue about composting that, or not buying it in the first place—if you do that, then that's money the retailers don't get, so it's not always clear-cut. The implications of zero waste are that we're going to have to take a good long look at those well-stocked supermarket shelves, too. Supermarkets keep their shelves stocked even when demand isn't there, which means they have to pay to dispose of a lot of food,' says Burns. 'But that cost is less to them than the cost in brand damage of having empty shelves.'</p>
            <p style="margin-bottom:10px;"><strong>F</strong> Recent history and changes in trends in recycling suggest that we should be prepared for unexpected developments. 'If someone back in the 1980s had suggested what waste would be like now, they would have been completely wrong,' says Richard Fisher, a PhD researcher at Cranfield University. 'Consumerism has developed at a pace we never expected. Nobody would have said there would be so much electronic waste. But recycling has grown, too—ten years ago, nobody would have predicted today's levels of recycling.' But he points out that the need to reduce waste is still a difficult message to sell to consumers. He suggests that what people are really concerned about is their loved ones and the future they face. 'Perhaps we can align the environmental message to these deep-seated values,' he says. 'We need to look at whether it's business that drives consumers or the other way around. You need government to play a leadership role, whereas countries such as the UK seem to be stepping away from the environment in pursuit of short-term economic goals.'</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 14–19</h4>
            <p style="margin-bottom:8px; font-size:13px; color:#475569;">Reading Passage 2 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.</p>
            <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:12px;border-radius:4px;font-size:13px;margin-bottom:12px;line-height:1.7;">
              <strong>i</strong> New terminology reflecting changing attitudes to waste disposal<br>
              <strong>ii</strong> Fundamental changes in behaviour in the past and future<br>
              <strong>iii</strong> Ways of rewarding the public for recycling<br>
              <strong>iv</strong> A surprising approach to waste disposal by several countries<br>
              <strong>v</strong> Difficult choices for individuals and businesses<br>
              <strong>vi</strong> Arguments against incineration from a country that uses it<br>
              <strong>vii</strong> A number of justifications for the use of incineration
            </div>
            <div class="q-row"><strong>14.</strong> Paragraph A <select id="rd_q14"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>15.</strong> Paragraph B <select id="rd_q15"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>16.</strong> Paragraph C <select id="rd_q16"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>17.</strong> Paragraph D <select id="rd_q17"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>18.</strong> Paragraph E <select id="rd_q18"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>
            <div class="q-row"><strong>19.</strong> Paragraph F <select id="rd_q19"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>

            <h4 style="margin:14px 0 8px;">Questions 20–23</h4>
            <p style="margin-bottom:8px; font-size:13px; color:#475569;">Look at the following people and the list of opinions below. Match each person with the correct opinion, A–G.</p>
            <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:12px;border-radius:4px;font-size:13px;margin-bottom:12px;line-height:1.7;">
              <strong>A.</strong> Incineration does not encourage responsible attitudes to waste disposal.<br>
              <strong>B.</strong> Recycling can sometimes create serious problems for the future.<br>
              <strong>C.</strong> Greater consumerism leads to higher levels of waste.<br>
              <strong>D.</strong> Proper systems are needed for the recycling of environmentally-friendly products.<br>
              <strong>E.</strong> Landfill remains a necessary option in many countries.<br>
              <strong>F.</strong> Incineration of waste is now relatively harmless to the environment.<br>
              <strong>G.</strong> Efforts to reduce waste may affect profits for some types of companies.
            </div>
            <div class="q-row"><strong>20.</strong> Ted Michaels <select id="rd_q20"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
            <div class="q-row"><strong>21.</strong> Joergen Fenhann <select id="rd_q21"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
            <div class="q-row"><strong>22.</strong> Joan Marc Simon <select id="rd_q22"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>
            <div class="q-row"><strong>23.</strong> Tim Burns <select id="rd_q23"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></div>

            <h4 style="margin:14px 0 8px;">Questions 24–26</h4>
            <p style="margin-bottom:8px; font-size:13px; color:#475569;">Complete the summary below. Write <strong>ONE WORD ONLY</strong> from the passage for each answer.</p>
            <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:16px; line-height:2.1; font-size:14px;">
              <h4 style="margin-bottom:6px; color:#0b1a30;">What recent history tells us about recycling</h4>
              Richard Fisher, a researcher from Cranfield University, points out that the pace of consumerism has increased more quickly than was predicted in the 1980s. There has, for example, been unexpected growth in waste from <strong>24</strong> <input type="text" id="rd_q24" class="inline-q"> products. He suggests that the need to protect the environment should be linked to basic values, and adds that it might be better if consumers had more influence over <strong>25</strong> <input type="text" id="rd_q25" class="inline-q"> and more direction was provided by <strong>26</strong> <input type="text" id="rd_q26" class="inline-q">.
            </div>
          `
        },
        {
          part: 3,
          title: "Passage 3: Mercator – The Map Maker (Questions 27–40)",
          passageHtml: `
            <h3 style="margin-bottom:6px;">Mercator – The Map Maker</h3>
            <p style="font-style:italic; color:#475569; margin-bottom:12px;">The cobbler's son who taught the world to draw itself</p>
            <p style="margin-bottom:10px;">Maps codify the miracle of existence. And the man who wrote the codes for the maps we use today was Gerard Mercator, a cobbler's son born 500 years ago on a muddy floodplain in northern Europe.</p>
            <p style="margin-bottom:10px;">Mercator was a humble man with a universal vision. In his own time he was 'the prince of modern geographers', his depictions of the planet and its regions unsurpassed in accuracy, clarity and consistency. More recently, he was crowned by the American scholar Robert W. Karrow as 'the first modern, scientific cartographer'. Where his predecessors had adopted a piecemeal approach to cartography, Mercator sought to wrap the world in systematic overlapping maps. Along the way he erected a number of historic milestones. He participated in the naming and mapping of 'America', he constructed the two most important globes of the 16th century, and the title of his pioneering 'modern geography', the Atlas, became the standard term for a volume of maps. Mercator also devised a new method - 'a projection' - of converting the spherical world into a two-dimensional map.</p>
            <p style="margin-bottom:10px;">Mercator was born in 1512 and died in 1594. His world was one of military conflict, social upheaval, religious revolution - and geographical discovery. He was ten years old when the survivors of the world's first circumnavigation returned to Spain in their leaking caravel. No better example is required of genius arising from turmoil. He knew poverty, plague, war and persecution. He was imprisoned for his ideas yet patronised by an emperor. His life was one of brilliant breakthroughs and abrupt reversals. In its telling, his is the story of the poor boy made good: the pauper who embraced the world, found fame, faced death, yet triumphed through fortitude. Variously described by his peers as honest, calm, candid, sincere and peaceable, Mercator wore an aura of calm in troubled times. His attitude to his geographical calling was described by his friend and neighbour, William Ghim, as 'indefatigable'. Some 40 or so of Mercator's letters have survived, together with examples of virtually all of his printed maps and globes.</p>
            <p style="margin-bottom:10px;">Mercator's most significant work was a project of cosmic proportions. A multi-part cosmography, the work would include a section on astronomy, a chronology of world events and a modern geography, which would eventually contain over 100 maps.</p>
            <p style="margin-bottom:10px;">Before he commenced the great work, Mercator produced in 1569 an enormous world map on a new projection. His method for converting the spherical globe into a two-dimensional map helped to solve the greatest cartographic riddle of the day: how could the course of a ship following a constant compass bearing be represented as a straight line on a map which had been constructed on a grid of latitude and longitude?</p>
            <p style="margin-bottom:10px;">Mercator's solution was to progressively increase the space between his lines of latitude, away from the equator. The effect was to straighten the lines of constant compass bearing (also known as rhumbs or loxodromes). Unfortunately, straightening the rhumbs caused areal* distortion: at the map's northern and southern extremities, the polar regions occupied the full width of the map, while North America appeared to fill half the circumference of the world.</p>
            <p style="margin-bottom:10px;">Few of Mercator's contemporaries understood what he was up to, despite the map's title explaining that it was intended 'for use in navigation'. Mercator knew that his projection was unsuitable as an areal description of the world, but it would be several decades before the map's true navigational value would be recognised.</p>
            <p style="margin-bottom:10px;">Meanwhile, Mercator was marshalling and editing all the geographical data he needed for his modern regional maps of the world. His sources were wide-ranging and multitudinous, including an imperial physician in Vienna and his competitor, the Viceroy of Holstein. He was still working on these maps when he died. The great cosmography that Mercator had already titled 'Atlas' would never be finished.</p>
            <p style="margin-bottom:10px;">In the Atlas, Mercator had embodied the principles of future mapmaking: his italic lettering, his identical map overlaps, his complete coverage of regions at more than one scale, his consistent use of grids of latitude and longitude, his singular editorial control, were all adopted as cartographic standards. 'Atlas', the cosmography, became 'atlas', the (Oxford English Dictionary) term for 'a collection of maps in a volume.'</p>
            <p style="margin-bottom:10px;">The projection assumed a life of its own. So powerful a cartographic tool did it become that Mercator the man became subsumed by his own device. By the 20th century, Mercator's Projection had been adopted by state cartographers to map the land that he had named 'North America'. In 1938, Mercator's Projection was selected by the Ordnance Survey to map Britain anew. And in 1974, the American cartographer Alden P. Colvocoresses used the Space Oblique Mercator Projection for the first satellite map of the USA. When the Jet Propulsion Laboratory sent Mariner 8 and Mariner 9 to map Mars, they undertook their Martian cartography on a standard Mercator Projection. One by one, the mappable orbs of our solar system are appearing on the worldwide web, flattened for our screens according to Mercator's cartographic principles.</p>
            <p style="margin-bottom:10px;">Mercator's Projection succeeded in reconciling the sphere and the plane, while his Atlas enveloped the world with an integrated system of maps.</p>
          `,
          questionsHtml: `
            <h4 style="margin-bottom:8px;">Questions 27–34</h4>
            <p style="margin-bottom:10px; font-size:13px; color:#475569;">Do the following statements agree with the information given in Reading Passage 3?<br>Choose <strong>TRUE</strong>, <strong>FALSE</strong>, or <strong>NOT GIVEN</strong>.</p>
            <div class="q-block"><p><strong>27.</strong> Cartographers before Mercator had tended to produce separate, individual maps.</p><label><input type="radio" name="rd_q27" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q27" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q27" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>28.</strong> Mercator was critical of the work of his contemporaries.</p><label><input type="radio" name="rd_q28" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q28" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q28" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>29.</strong> During his life, Mercator experienced great changes of fortune.</p><label><input type="radio" name="rd_q29" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q29" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q29" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>30.</strong> Most of Mercator's published work remains intact today.</p><label><input type="radio" name="rd_q30" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q30" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q30" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>31.</strong> Mercator started work on his projection shortly after embarking on his cosmography.</p><label><input type="radio" name="rd_q31" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q31" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q31" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>32.</strong> Mercator's Projection was immediately seen as a major breakthrough.</p><label><input type="radio" name="rd_q32" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q32" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q32" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>33.</strong> Mercator produced an accurate areal description of the world.</p><label><input type="radio" name="rd_q33" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q33" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q33" value="NOT GIVEN"> NOT GIVEN</label></div>
            <div class="q-block"><p><strong>34.</strong> Mercator consulted the work of various people when producing his maps.</p><label><input type="radio" name="rd_q34" value="TRUE"> TRUE</label><label><input type="radio" name="rd_q34" value="FALSE"> FALSE</label><label><input type="radio" name="rd_q34" value="NOT GIVEN"> NOT GIVEN</label></div>

            <h4 style="margin:14px 0 8px;">Questions 35–40</h4>
            <p style="margin-bottom:8px; font-size:13px; color:#475569;">Complete the notes below. Choose <strong>NO MORE THAN TWO WORDS</strong> from the passage for each answer.</p>
            <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:16px; line-height:2.1; font-size:14px;">
              <h4 style="margin-bottom:6px; color:#0b1a30;">Mercator's Projection</h4>
              <div><strong>His aim:</strong> His attempt to represent the globe as a <strong>35</strong> <input type="text" id="rd_q35" class="inline-q"> map.</div>
              <div><strong>Problem:</strong> When sailors used a map based on lines of latitude and longitude and kept to a constant compass bearing, the course of the ship could not be shown as a <strong>36</strong> <input type="text" id="rd_q36" class="inline-q"> on a map.</div>
              <div><strong>Solution:</strong> To increase the space separating the lines of latitude, the further they are from the equator.</div>
              <div><strong>Result:</strong> When Mercator straightened the 'rhumbs' as intended, this produced <strong>37</strong> <input type="text" id="rd_q37" class="inline-q"> at the northern and southern extremities, with the full width of the map being taken up by the <strong>38</strong> <input type="text" id="rd_q38" class="inline-q">.</div>
              <div><strong>Original intention:</strong> Mercator originally designed the map for <strong>39</strong> <input type="text" id="rd_q39" class="inline-q"> purposes.</div>
              <div><strong>Uses up to the present day:</strong> Various uses including the mapping of <strong>40</strong> <input type="text" id="rd_q40" class="inline-q"> by state cartographers. Also used to portray planets in our solar system on the web.</div>
            </div>
          `
        }
      ],
      answers: {
        1: ["not given"], 2: ["not given"], 3: ["true"], 4: ["true"], 5: ["false"], 6: ["not given"],
        7: ["skeletons"], 8: ["skull"], 9: ["shelter"], 10: ["plants"], 11: ["europe"], 12: ["teeth"], 13: ["hibernate"],
        14: ["iv"], 15: ["vii"], 16: ["vi"], 17: ["i"], 18: ["v"], 19: ["ii"],
        20: ["f"], 21: ["c"], 22: ["d"], 23: ["g"],
        24: ["electronic"], 25: ["business"], 26: ["government"],
        27: ["true"], 28: ["not given"], 29: ["true"], 30: ["true"], 31: ["false"], 32: ["false"], 33: ["false"], 34: ["true"],
        35: ["two-dimensional"], 36: ["straight line"], 37: ["areal distortion"], 38: ["polar regions"], 39: ["navigation"], 40: ["north america"]
      }
    }
  ]
};
```[cite: 11, 12, 13, 14, 15, 16, 17, 18]
