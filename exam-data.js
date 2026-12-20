const EXAM_DATA = {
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
            <div>• It consists of around <strong>21</strong> <input type="text" id="lis_q21" class="inline-q"> students.</div>
            <div>• It is due to play in a <strong>22</strong> <input type="text" id="lis_q22" class="inline-q"> band competition.</div>
            <div>• It has been invited to play in the town’s <strong>23</strong> <input type="text" id="lis_q23" class="inline-q"></div>
            <div>• They have listened to a talk by a <strong>24</strong> <input type="text" id="lis_q24" class="inline-q"></div>
            <div>• Joe will discuss a <strong>25</strong> <input type="text" id="lis_q25" class="inline-q"> with the band.</div>
            <div>• Joe hopes the band will attend a <strong>26</strong> <input type="text" id="lis_q26" class="inline-q"> next month.</div>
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

  readingVariants: [
    {
      variantId: "Reading Variant 1",
      passages: [
        {
          part: 1,
          title: "Passage 1: The life of Beatrix Potter (Q1–13)",
          passageHtml: `<h3>The life of Beatrix Potter</h3><p style="margin-top:10px;">Beatrix Potter is one of the best-selling children's authors of all time...</p>`,
          questionsHtml: `<div class="q-row"><strong>1.</strong> <input type="text" id="rd_q1" class="inline-q"></div>`
        },
        {
          part: 2,
          title: "Passage 2: Solving the problem of waste disposal (Q14–26)",
          passageHtml: `<h3>Solving the problem of waste disposal</h3><p style="margin-top:10px;">For many years, burning rubbish has been portrayed as the lazy option...</p>`,
          questionsHtml: `<div class="q-row"><strong>14.</strong> <select id="rd_q14"><option value="">--</option><option>i</option><option>ii</option><option>iii</option><option>iv</option><option>v</option><option>vi</option><option>vii</option></select></div>`
        },
        {
          part: 3,
          title: "Passage 3: Movement Underwater (Q27–40)",
          passageHtml: `<h3>Movement Underwater</h3><p style="margin-top:10px;">Self-propelled motion is a fundamental ability in many organisms...</p>`,
          questionsHtml: `<div class="q-row"><strong>27.</strong> <select id="rd_q27"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>`
        }
      ],
      answers: { 1: ["governess"], 14: ["iv"], 27: ["d"] }
    },
    {
      variantId: "Reading Variant 2",
      passages: [
        {
          part: 1,
          title: "Passage 1: The Life of Louis Braille (Q1–13)",
          passageHtml: `<h3>The Life of Louis Braille</h3><p style="margin-top:10px;">Louis Braille was born in Coupvray, France on January 4, 1809...</p>`,
          questionsHtml: `<div class="q-row"><strong>1.</strong> <input type="text" id="rd_q1" class="inline-q"></div>`
        },
        {
          part: 2,
          title: "Passage 2: Storytelling (Q14–26)",
          passageHtml: `<h3>Storytelling</h3><p style="margin-top:10px;">It was told, we suppose, to people crouched around a fire...</p>`,
          questionsHtml: `<div class="q-row"><strong>14.</strong> <select id="rd_q14"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></div>`
        },
        {
          part: 3,
          title: "Passage 3: Indoor Air Pollution (Q27–40)",
          passageHtml: `<h3>Indoor Air Pollution</h3><p style="margin-top:10px;">The most effective means of reducing indoor air pollution is...</p>`,
          questionsHtml: `<div class="q-row"><strong>27.</strong> <select id="rd_q27"><option value="">--</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></div>`
        }
      ],
      answers: { 1: ["infection"], 14: ["d"], 27: ["a"] }
    }
  ]
};
