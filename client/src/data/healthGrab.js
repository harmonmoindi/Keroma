// Health Grab educational content. Keys are Cloudinary filename stems (without extensions).
// Keep these keys aligned with the original filenames; do not rename source images.
const shared = {
  iron: {
    purpose: "Iron is needed to make haemoglobin, the protein in red blood cells that carries oxygen around the body.",
    whenToConsider: ["Heavy menstrual bleeding", "Pregnancy", "Blood donation", "A diet low in iron", "A confirmed low ferritin or iron level"],
    foodSources: ["Beef and other meats", "Beans and lentils", "Dark leafy greens", "Fortified cereals", "Fish"],
    deficiencyInformation: "Iron deficiency can cause tiredness, weakness, dizziness and iron-deficiency anaemia. These symptoms have many possible causes, so testing is useful.",
    safety: "Iron supplements are not suitable for everyone and can be harmful in excess. Consider a blood count and ferritin test before supplementing. Vitamin C-containing foods can improve absorption of plant-based iron.",
    tags: ["minerals", "blood", "menstruation", "pregnancy", "diet"]
  },
  potassium: {
    purpose: "Potassium is an electrolyte that helps regulate fluid balance, nerve signals, muscle contraction and normal heart rhythm.",
    whenToConsider: ["Prolonged vomiting or diarrhoea", "Heavy sweating during prolonged activity", "Use of certain medicines", "A medically identified low potassium level"],
    foodSources: ["Beans and lentils", "Potatoes and sweet potatoes", "Bananas", "Avocado", "Spinach"],
    deficiencyInformation: "Low potassium can cause muscle weakness, cramps, constipation and, in severe cases, abnormal heart rhythms.",
    safety: "Do not self-prescribe potassium tablets or salt substitutes. Kidney disease and some blood-pressure or heart medicines can cause potassium to build up to dangerous levels. Significant fluid losses may require oral rehydration solution rather than potassium alone.",
    tags: ["minerals", "electrolytes", "exercise", "hydration"]
  },
  magnesium: {
    purpose: "Magnesium supports hundreds of processes, including energy production, muscle and nerve function, protein synthesis and normal blood glucose regulation.",
    whenToConsider: ["Low intake of nuts, seeds, legumes and whole grains", "Persistent diarrhoea or malabsorption", "Certain long-term medicines", "A confirmed low magnesium level"],
    foodSources: ["Pumpkin seeds", "Almonds and other nuts", "Beans", "Whole grains", "Dark leafy greens"],
    deficiencyInformation: "Low magnesium may cause weakness, nausea, muscle cramps or abnormal heart rhythms. Mild deficiency may have few obvious symptoms.",
    safety: "High-dose supplements can cause diarrhoea and may be unsafe with impaired kidney function. Magnesium can also interfere with absorption of some antibiotics and osteoporosis medicines; ask a clinician or pharmacist about timing.",
    tags: ["minerals", "muscles", "sleep", "exercise"]
  },
  b12: {
    purpose: "Vitamin B12 is required for DNA production, healthy red blood cells and normal nervous-system function.",
    whenToConsider: ["A vegan diet without reliable fortified foods or supplementation", "Older age", "Some digestive or absorption disorders", "Long-term metformin or acid-suppressing medication use", "A confirmed low B12 level"],
    foodSources: ["Fish and shellfish", "Meat", "Eggs", "Milk and yoghurt", "B12-fortified foods"],
    deficiencyInformation: "Deficiency can cause fatigue, anaemia, tingling or numbness, balance problems and memory or concentration changes. Nerve effects can become long-lasting if untreated.",
    safety: "A blood test can help identify deficiency. People with absorption problems may need a clinician-directed treatment plan rather than relying on ordinary multivitamins.",
    tags: ["vitamins", "blood", "brain", "nervous-system", "vegan", "ageing"]
  },
  omega3: {
    purpose: "Omega-3 fatty acids are essential fats. EPA and DHA are important components of cell membranes; DHA is particularly concentrated in the brain and eyes. ALA is the plant-based omega-3.",
    whenToConsider: ["Rarely eating oily fish", "A diet with limited sources of essential fats", "A clinician-recommended plan for specific triglyceride or health concerns"],
    foodSources: ["Sardines and mackerel", "Salmon and other oily fish", "Chia seeds", "Ground flaxseed", "Walnuts"],
    deficiencyInformation: "There is no simple everyday symptom that reliably identifies omega-3 deficiency. A varied diet is the usual starting point.",
    safety: "Fish-oil supplements are not a substitute for prescribed cardiovascular treatment. High doses may increase bleeding risk or interact with medicines; discuss therapeutic doses with a clinician.",
    tags: ["fats", "heart", "brain", "diet"]
  }
};

const entries = {
  "Vitamin-b6": {
    purpose: "Vitamin B6 helps the body metabolise protein and supports neurotransmitter production, immune function and haemoglobin formation.",
    whenToConsider: ["A restrictive or low-quality diet", "Certain medical conditions or medicines that affect B6 status", "A confirmed deficiency"],
    foodSources: ["Fish and poultry", "Chickpeas", "Potatoes", "Bananas", "Fortified cereals"],
    deficiencyInformation: "Deficiency may cause skin changes, a sore tongue, anaemia or neurological symptoms, but these signs are not specific.",
    safety: "Long-term high-dose vitamin B6 supplements can cause nerve damage. Avoid taking high doses without medical advice.", tags: ["vitamins", "energy", "nervous-system"]
  },
  "vitamin-a": {
    purpose: "Vitamin A supports normal vision, immune function, reproduction and the maintenance of healthy skin and tissues.",
    whenToConsider: ["A diet with very little vitamin-A-rich food", "Conditions that impair fat absorption", "A deficiency diagnosed by a health professional"],
    foodSources: ["Liver and eggs", "Carrots and sweet potatoes", "Pumpkin", "Spinach and sukuma wiki", "Mango"],
    deficiencyInformation: "Deficiency can affect vision, especially in dim light, and impair immune function.",
    safety: "Preformed vitamin A can accumulate in the body. High doses can be toxic and are particularly risky during pregnancy. Beta-carotene-rich foods are a safer dietary source for most people.", tags: ["vitamins", "skin", "vision", "immunity"]
  },
  "vitamin-b1": {
    purpose: "Vitamin B1 (thiamine) helps convert food into usable energy and supports normal nerve, muscle and heart function.",
    whenToConsider: ["Very limited food intake", "Chronic heavy alcohol use", "Prolonged vomiting or malnutrition", "Certain conditions affecting absorption"],
    foodSources: ["Whole grains", "Beans and peas", "Pork", "Nuts and seeds", "Fortified cereals"],
    deficiencyInformation: "Severe deficiency can affect the nerves and heart. In people with alcohol dependence or severe malnutrition it can cause a medical emergency.",
    safety: "People at risk of severe deficiency need prompt medical assessment; supplementation should not delay urgent care.", tags: ["vitamins", "energy", "nervous-system"]
  },
  "vitamin-b12": shared.b12,
  "vitami-b12": shared.b12,
  "vitamin-c": {
    purpose: "Vitamin C is needed to make collagen, support wound healing and help the body absorb iron from plant foods. It also acts as an antioxidant.",
    whenToConsider: ["Very low fruit and vegetable intake", "Smoking, which increases vitamin C requirements", "A restrictive diet", "A diagnosed deficiency"],
    foodSources: ["Guavas", "Oranges and other citrus fruits", "Bell peppers", "Tomatoes", "Broccoli and sukuma wiki"],
    deficiencyInformation: "Severe deficiency can cause scurvy, with symptoms such as bleeding gums, easy bruising, joint pain and poor wound healing.",
    safety: "Food is usually sufficient. High-dose supplements can cause diarrhoea and may increase kidney-stone risk in susceptible people.", tags: ["vitamins", "skin", "iron-absorption", "immunity"]
  },
  "vitamin-d": {
    purpose: "Vitamin D helps the body absorb calcium and phosphorus and supports bone, muscle and immune function.",
    whenToConsider: ["Spending most of the day indoors", "Limited exposure to sunlight", "Older age or covered skin with little sun exposure", "Conditions affecting fat absorption", "A confirmed low vitamin D level"],
    foodSources: ["Oily fish", "Egg yolks", "Vitamin-D-fortified milk or plant drinks", "Fortified cereals"],
    deficiencyInformation: "Low vitamin D can contribute to weak bones and muscle weakness. Symptoms alone cannot confirm deficiency.",
    safety: "Avoid high-dose or prolonged supplementation without guidance. Excess vitamin D can cause high blood calcium and kidney problems.", tags: ["vitamins", "bones", "muscles", "sunlight", "ageing"]
  },
  "vitamin-k": {
    purpose: "Vitamin K is required to activate proteins involved in normal blood clotting and bone metabolism.",
    whenToConsider: ["A condition that affects fat absorption", "Certain long-term antibiotic or other medicine use", "A medically identified deficiency"],
    foodSources: ["Sukuma wiki and kale", "Spinach", "Broccoli", "Cabbage", "Vegetable oils"],
    deficiencyInformation: "Deficiency can cause easy bruising or bleeding, but it is uncommon in healthy adults eating a varied diet.",
    safety: "People taking warfarin should keep vitamin K intake consistent and discuss dietary or supplement changes with their anticoagulation clinician.", tags: ["vitamins", "bones", "blood"]
  },
  "iron": shared.iron, "ironn": shared.iron,
  "omegga-3": shared.omega3, "omega-3": shared.omega3,
  "potassium": shared.potassium, "potassiumm": shared.potassium,
  "magnesium": shared.magnesium, "magnesiumm": shared.magnesium,
  "zinc": {
    purpose: "Zinc supports immune function, wound healing, DNA and protein synthesis, growth and normal taste and smell.",
    whenToConsider: ["A diet low in zinc-rich foods", "A restrictive vegan or vegetarian diet with limited planning", "Digestive conditions that impair absorption", "A confirmed deficiency"],
    foodSources: ["Meat and seafood", "Eggs and dairy", "Beans and lentils", "Pumpkin seeds", "Nuts and whole grains"],
    deficiencyInformation: "Deficiency may affect taste and smell, slow wound healing, cause hair loss or increase susceptibility to infections.",
    safety: "High-dose zinc taken for weeks can cause copper deficiency and interact with some antibiotics. Avoid long-term high-dose use without advice.", tags: ["minerals", "immunity", "skin", "hair"]
  },
  "fiber": {
    purpose: "Dietary fibre supports bowel regularity, feeds beneficial gut microbes and can help manage cholesterol and blood-glucose levels.",
    whenToConsider: ["Low intake of vegetables, fruits, legumes or whole grains", "Constipation", "A diet relying heavily on refined or ultra-processed foods"],
    foodSources: ["Beans and lentils", "Oats and whole grains", "Vegetables", "Fruits with edible skin", "Nuts and seeds"],
    deficiencyInformation: "Low fibre intake can contribute to constipation and may make it harder to maintain a healthy gut and cardiometabolic profile.",
    safety: "Increase fibre gradually and drink enough fluid. People with bowel strictures or certain digestive conditions may need individual advice.", tags: ["diet", "gut", "digestion", "heart"]
  },
  "protein": {
    purpose: "Protein supplies amino acids needed to build and repair tissues and make enzymes, hormones and immune proteins.",
    whenToConsider: ["Older age or reduced appetite", "Recovery from illness, injury or surgery", "Strength training or high activity", "A diet with little protein-rich food"],
    foodSources: ["Eggs and dairy", "Fish and lean meat", "Beans and lentils", "Soy foods", "Nuts and seeds"],
    deficiencyInformation: "Inadequate protein over time can contribute to muscle loss, poor recovery and impaired growth. Overall energy intake also matters.",
    safety: "Protein powders are not essential when food intake is adequate. People with kidney or liver disease should get individual advice before substantially increasing protein.", tags: ["diet", "muscles", "exercise", "ageing"]
  },
  "bone-foods": {
    purpose: "This collection highlights foods that provide calcium, vitamin D, vitamin K, magnesium and protein, which work together in bone maintenance.",
    whenToConsider: ["Growing years", "Menopause and later life", "Low calcium intake", "Limited sunlight exposure", "A history or risk of low bone density"],
    foodSources: ["Milk, yoghurt and fortified alternatives", "Sardines with soft bones", "Calcium-set tofu", "Sukuma wiki and other greens", "Eggs and oily fish"],
    deficiencyInformation: "Low calcium or vitamin D intake over time can affect bone health. Bone loss is often silent, so risk assessment matters.",
    safety: "Calcium and vitamin D supplements are not automatically needed by everyone. Excess supplemental calcium may be harmful for some people; assess diet and individual risk first.", tags: ["food-collection", "bones", "ageing", "menopause"]
  },
  "gut-foods": {
    purpose: "This collection focuses on foods that support digestion and a diverse gut microbiome through fibre, prebiotic compounds and fermented foods.",
    whenToConsider: ["A diet low in plant foods and fibre", "Irregular bowel habits", "Wanting to diversify everyday plant-food intake"],
    foodSources: ["Beans and lentils", "Oats", "Onions and garlic", "Bananas", "Plain yoghurt with live cultures"],
    deficiencyInformation: "There is no single clinical condition called a lack of gut foods. Low fibre intake can contribute to constipation and reduce the variety of substrates available to gut microbes.",
    safety: "Increase fibre gradually. Fermented foods and probiotics are not suitable or necessary for every person, especially some people who are severely immunocompromised.", tags: ["food-collection", "gut", "digestion"]
  },
  "prebiotic": {
    purpose: "Prebiotics are substances, often specific types of dietary fibre, that are selectively used by beneficial gut microorganisms.",
    whenToConsider: ["Low intake of fibre-rich plant foods", "Wanting to support a varied gut microbiome through diet", "Building a more diverse, plant-rich eating pattern"],
    foodSources: ["Onions and garlic", "Leeks and asparagus", "Beans and lentils", "Oats", "Slightly green bananas"],
    deficiencyInformation: "Prebiotics are not an essential vitamin or mineral, and there is no standard prebiotic-deficiency diagnosis. They are one part of a fibre-rich dietary pattern.",
    safety: "Some prebiotic fibres can increase gas, bloating or discomfort, particularly in people sensitive to fermentable carbohydrates. Start with small food portions and adjust to tolerance.", tags: ["food-collection", "gut", "digestion", "fibre"]
  },
  "blood-foods": {
    purpose: "This collection features foods with iron, folate, vitamin B12 and protein, nutrients involved in making healthy red blood cells.",
    whenToConsider: ["Menstruation, especially heavy bleeding", "Pregnancy", "A diet low in iron, folate or B12", "Blood donation", "A diagnosed anaemia or nutrient deficiency"],
    foodSources: ["Meat and fish", "Beans and lentils", "Dark leafy greens", "Eggs and dairy", "Fortified grains"],
    deficiencyInformation: "Iron, folate and B12 deficiencies can all contribute to anaemia, but they require different treatment. A blood count and targeted tests help identify the cause.",
    safety: "Do not assume all anaemia is caused by iron deficiency. Unnecessary iron can be harmful; seek assessment for persistent fatigue or suspected anaemia.", tags: ["food-collection", "blood", "menstruation", "pregnancy"]
  },
  "brain-foods": {
    purpose: "This collection includes foods providing omega-3 fats, B vitamins, iron, iodine and other nutrients needed for normal brain and nervous-system function.",
    whenToConsider: ["A diet with little variety", "Rarely eating oily fish", "Pregnancy planning and pregnancy, where specific nutrient needs change", "Older age and risk of B12 deficiency"],
    foodSources: ["Sardines and other oily fish", "Eggs", "Beans and whole grains", "Nuts and seeds", "Vegetables and fruits"],
    deficiencyInformation: "Deficiencies in B12, iodine, iron and other nutrients can affect neurological or cognitive function, but food cannot be used to diagnose or treat memory problems.",
    safety: "No single food or supplement prevents dementia or guarantees better concentration. Sudden confusion or new neurological symptoms need medical assessment.", tags: ["food-collection", "brain", "nervous-system", "ageing"]
  },
  "kidney-foods": {
    purpose: "This collection introduces foods and dietary principles relevant to kidney health. The best choices depend on kidney function, blood tests and treatment.",
    whenToConsider: ["Living with diagnosed chronic kidney disease", "Being advised to manage sodium, potassium or phosphorus", "Wanting general kidney-supportive eating habits"],
    foodSources: ["Fresh, minimally processed foods", "Vegetables and fruits selected to suit individual potassium needs", "Appropriate protein portions", "Lower-sodium meals"],
    deficiencyInformation: "Kidney disease can change fluid, electrolyte and mineral balance. It does not mean everyone should avoid the same foods.",
    safety: "People with kidney disease should follow an individual renal dietitian or clinician plan. Do not use potassium supplements or potassium-based salt substitutes without approval.", tags: ["food-collection", "kidney", "medical-condition"]
  },
  "collagen-food": {
    purpose: "Collagen is a structural protein in skin, bones, tendons and connective tissue. The body makes collagen using amino acids and requires vitamin C for its synthesis.",
    whenToConsider: ["A diet low in protein or vitamin C", "Supporting normal tissue repair and skin health through balanced nutrition"],
    foodSources: ["Fish, poultry and meat", "Eggs and legumes for protein", "Guava and citrus fruits for vitamin C", "Bell peppers and tomatoes", "Gelatin-containing foods"],
    deficiencyInformation: "There is no simple symptom that proves a person needs collagen supplements. Poor wound healing or skin changes can have many causes.",
    safety: "Collagen supplements are not necessary for most people and evidence for specific cosmetic benefits is mixed. Check the source for allergies and product quality.", tags: ["food-collection", "skin", "joints"]
  },
  "lung-foods": {
    purpose: "This collection highlights a balanced eating pattern with fruits, vegetables, whole grains and healthy fats that supports general health, including respiratory health.",
    whenToConsider: ["Wanting a varied, nutrient-rich diet", "Low fruit and vegetable intake", "Recovery nutrition alongside medical care"],
    foodSources: ["Citrus and other fruits", "Leafy greens", "Beans and whole grains", "Nuts and seeds", "Oily fish"],
    deficiencyInformation: "No specific food treats lung disease or reverses smoking-related damage. Adequate nutrition supports overall health but does not replace respiratory treatment.",
    safety: "Persistent breathlessness, wheezing or chest symptoms need medical assessment. Avoid claims that detox foods cleanse or repair the lungs.", tags: ["food-collection", "respiratory", "immunity"]
  },
  "anti-aging": {
    purpose: "This collection focuses on foods that provide antioxidants, protein, healthy fats and vitamins involved in normal cell protection and tissue maintenance.",
    whenToConsider: ["Wanting to support healthy ageing", "Low intake of fruits, vegetables or protein", "Building a balanced long-term eating pattern"],
    foodSources: ["Berries and colourful fruits", "Leafy greens", "Nuts and seeds", "Oily fish", "Beans and whole grains"],
    deficiencyInformation: "Ageing is a normal biological process. No food or supplement has been shown to stop or reverse ageing.",
    safety: "Be cautious of products promising anti-ageing cures. High-dose antioxidant supplements are not a substitute for a balanced diet and may carry risks.", tags: ["food-collection", "ageing", "skin"]
  },
  "happy-hormones": {
    purpose: "This collection features foods that provide nutrients involved in normal hormone production, neurotransmitter synthesis and nervous-system function.",
    whenToConsider: ["A restrictive or inconsistent diet", "Low intake of protein-rich foods", "Wanting to support general wellbeing with balanced meals"],
    foodSources: ["Eggs and dairy", "Beans and lentils", "Whole grains", "Nuts and seeds", "Oily fish"],
    deficiencyInformation: "Mood and hormone symptoms have many possible causes. There is no food that directly switches on happiness or balances all hormones.",
    safety: "Persistent low mood, severe mood changes or menstrual irregularities deserve appropriate health assessment rather than self-treatment with supplements.", tags: ["food-collection", "mood", "hormones"]
  },
  "energy": {
    purpose: "Energy comes primarily from food calories. Carbohydrates, fats and protein provide energy, while B vitamins and iron help the body use nutrients and transport oxygen.",
    whenToConsider: ["Skipping meals", "Low overall food intake", "A diet low in iron or B-vitamin sources", "Persistent fatigue that needs investigation"],
    foodSources: ["Whole grains and starchy vegetables", "Beans and lentils", "Eggs and yoghurt", "Fruit", "Nuts and seeds"],
    deficiencyInformation: "Fatigue can be associated with anaemia or nutrient deficiencies, but also sleep, infection, thyroid conditions and many other causes.",
    safety: "Energy drinks and stimulant supplements do not correct an underlying deficiency. Seek assessment for persistent or unexplained fatigue.", tags: ["food-collection", "energy", "blood"]
  },
  "energy-boost": {
    purpose: "This collection focuses on balanced meals and snacks combining carbohydrates, protein and fibre to provide energy and help sustain fullness.",
    whenToConsider: ["Long gaps between meals", "Physical activity", "Low overall energy intake", "Needing practical balanced snack ideas"],
    foodSources: ["Bananas and other fruits", "Oats", "Yoghurt", "Nuts and seeds", "Beans and whole grains"],
    deficiencyInformation: "Feeling low in energy does not automatically mean a vitamin deficiency. Persistent tiredness should be assessed rather than masked with stimulants.",
    safety: "No food gives an instant or guaranteed energy boost. Balance portions with your needs and avoid relying on high-caffeine products.", tags: ["food-collection", "energy", "exercise"]
  },
  "heart-foods": {
    purpose: "This collection highlights foods rich in fibre, unsaturated fats and potassium, which can support cardiovascular health as part of an overall healthy diet.",
    whenToConsider: ["Wanting to support heart health", "High intake of salty or highly processed foods", "Low intake of fibre-rich plant foods", "Managing cholesterol or blood pressure with professional guidance"],
    foodSources: ["Beans and lentils", "Oats and whole grains", "Sardines and other oily fish", "Avocado and nuts", "Vegetables and fruits"],
    deficiencyInformation: "Heart health is influenced by many factors, including blood pressure, cholesterol, smoking, activity, genetics and medical conditions.",
    safety: "Potassium-rich diets are not appropriate in the same way for everyone, especially some people with kidney disease or taking certain medicines. Food does not replace prescribed heart medication.", tags: ["food-collection", "heart", "blood-pressure"]
  },
  "natural-glow": {
    purpose: "This collection features foods providing protein, vitamin C, vitamin A, vitamin E, zinc and healthy fats that support normal skin structure and function.",
    whenToConsider: ["Low intake of colourful fruits and vegetables", "A diet low in protein or healthy fats", "Wanting to support skin health through nutrition"],
    foodSources: ["Guava and citrus fruits", "Carrots and sweet potatoes", "Avocado and nuts", "Eggs and fish", "Leafy greens"],
    deficiencyInformation: "Some nutrient deficiencies can affect skin, but acne, dryness and other skin conditions have multiple causes.",
    safety: "No food guarantees glowing skin or treats a dermatological condition. Avoid high-dose vitamin A or other beauty supplements without advice.", tags: ["food-collection", "skin", "hair"]
  },
  "hair-foods": {
    purpose: "Hair growth depends on adequate energy, protein and micronutrients including iron and zinc. Hair changes can sometimes accompany nutritional deficiency.",
    whenToConsider: ["A restrictive diet or rapid weight loss", "Heavy menstrual bleeding or suspected low iron", "Low protein intake", "Hair shedding alongside other deficiency symptoms"],
    foodSources: ["Eggs and fish", "Beans and lentils", "Meat or iron-rich alternatives", "Nuts and seeds", "Leafy greens"],
    deficiencyInformation: "Iron, zinc, protein and other deficiencies can contribute to hair loss, but genetics, hormones, illness and stress are also common causes.",
    safety: "Biotin and other hair supplements help mainly when a deficiency exists. High-dose biotin can interfere with important blood-test results. Investigate persistent hair loss.", tags: ["food-collection", "hair", "iron", "zinc"]
  },
  "sleep-foods": {
    purpose: "This collection includes foods that provide nutrients involved in normal nervous-system function and sleep-related physiology. Food is only one influence on sleep.",
    whenToConsider: ["Irregular or unbalanced eating patterns", "Low intake of magnesium-rich foods", "Wanting a balanced evening meal or snack"],
    foodSources: ["Oats and whole grains", "Yoghurt and milk", "Bananas", "Nuts and seeds", "Kiwi and other fruits"],
    deficiencyInformation: "Poor sleep is not proof of magnesium or another nutrient deficiency. Stress, sleep schedules, caffeine and medical conditions can all affect sleep.",
    safety: "Foods and supplements are not a substitute for evaluating persistent insomnia or sleep apnoea. Avoid taking high-dose sleep supplements without advice.", tags: ["food-collection", "sleep", "magnesium"]
  },
  "menstrual-foods": {
    purpose: "This collection highlights foods that can help meet nutritional needs during menstruation, especially iron lost through bleeding, alongside vitamin C and magnesium.",
    whenToConsider: ["Monthly menstruation", "Heavy or prolonged menstrual bleeding", "Low intake of iron-rich foods", "A confirmed low iron level"],
    foodSources: ["Beans and lentils", "Meat and fish", "Sukuma wiki and spinach", "Guava, citrus and bell peppers", "Nuts and seeds"],
    deficiencyInformation: "Heavy periods can increase the risk of iron deficiency. Fatigue, breathlessness and dizziness warrant assessment; a full blood count and ferritin may be useful.",
    safety: "Not everyone who menstruates needs iron supplements. Seek assessment for heavy bleeding and avoid taking iron routinely without establishing need.", tags: ["food-collection", "menstruation", "iron", "blood"]
  },
  "ovulation-foods": {
    purpose: "This collection supports general reproductive nutrition with foods providing folate, iron, zinc, omega-3 fats, protein and other nutrients.",
    whenToConsider: ["Trying to conceive", "Preparing for pregnancy", "A diet with limited variety", "Wanting to support general reproductive health"],
    foodSources: ["Leafy greens and legumes for folate", "Eggs and seafood", "Nuts and seeds", "Oily fish", "Whole grains and fruits"],
    deficiencyInformation: "No particular food guarantees ovulation or fertility. Menstrual-cycle changes can have many causes and may need clinical assessment.",
    safety: "Anyone who could become pregnant should discuss recommended folic acid before conception. Avoid high-dose retinol/vitamin A supplements during pregnancy unless specifically prescribed.", tags: ["food-collection", "reproductive-health", "pregnancy"]
  },
  "hyaluronic-acid": {
    purpose: "Hyaluronic acid is a substance naturally present in the body that binds water and helps lubricate joints and maintain tissue hydration. It is also used in skincare.",
    whenToConsider: ["Learning about skin hydration products", "Discussing a specific joint or eye treatment with a health professional"],
    foodSources: ["There is no established food source that directly supplies meaningful hyaluronic acid; a balanced diet supports normal tissue health."],
    deficiencyInformation: "There is no routine dietary hyaluronic-acid deficiency diagnosis. Skin hydration and joint symptoms have multiple causes.",
    safety: "Topical, oral and injected products are different. Injections should only be administered by qualified professionals; evidence and risks vary by use.", tags: ["skincare", "skin", "joints"]
  },
  "retinol": {
    purpose: "Retinol is a form of vitamin A used in topical skincare. It can influence skin-cell turnover and is used for concerns such as acne and photoageing.",
    whenToConsider: ["Learning about topical skincare ingredients", "Discussing acne or photoageing treatment with a dermatologist or pharmacist"],
    foodSources: ["Dietary vitamin A comes from eggs, dairy and liver; beta-carotene comes from carrots, pumpkin and leafy greens. These foods are not the same as applying topical retinol."],
    deficiencyInformation: "Topical retinol is a skincare ingredient, not a treatment for dietary vitamin A deficiency.",
    safety: "Topical retinoids can irritate skin and increase sun sensitivity. Avoid retinoid skincare during pregnancy or when trying to conceive unless a clinician advises otherwise. Do not take high-dose vitamin A for cosmetic purposes.", tags: ["skincare", "skin", "vitamin-a"]
  },
  "salicyclic-acid": {
    purpose: "Salicylic acid is a topical beta-hydroxy acid that exfoliates inside pores and is commonly used for acne and clogged pores. It is not a dietary nutrient.",
    whenToConsider: ["Learning about skincare for clogged pores or acne", "Considering an over-the-counter topical acne product"],
    foodSources: ["Salicylic acid skincare products are applied to the skin; foods are not a recommended way to use it as an acne treatment."],
    deficiencyInformation: "There is no salicylic-acid deficiency. It is a skincare active ingredient, not an essential vitamin or mineral.",
    safety: "Topical products can cause dryness or irritation. Follow the product directions, avoid combining multiple irritating actives at once and seek advice for severe reactions.", tags: ["skincare", "skin", "acne"]
  },
};

export const healthGrabInfo = entries;

export const HEALTH_GRAB_FILTERS = [
  { key: "all", label: "All" },
  { key: "vitamins", label: "Vitamins" },
  { key: "minerals", label: "Minerals" },
  { key: "food-collection", label: "Food collections" },
  { key: "fats", label: "Healthy fats" },
  { key: "skincare", label: "Skincare" },
];

export const HEALTH_GRAB_CONDITIONS = [
  { key: "sunlight", label: "Limited sunlight", tags: ["sunlight", "bones"] },
  { key: "menstruation", label: "Menstruation", tags: ["menstruation", "iron", "blood"] },
  { key: "pregnancy", label: "Pregnancy planning & pregnancy", tags: ["pregnancy", "blood"] },
  { key: "menopause", label: "Menopause", tags: ["menopause", "bones", "ageing"] },
  { key: "exercise", label: "Intense physical activity", tags: ["exercise", "muscles", "electrolytes", "energy"] },
  { key: "vegan", label: "Vegan or restricted diet", tags: ["vegan", "diet", "blood"] },
  { key: "gut", label: "Digestive health", tags: ["gut", "digestion", "fibre"] },
  { key: "ageing", label: "Ageing", tags: ["ageing", "bones", "nervous-system"] },
  { key: "skin", label: "Skin health", tags: ["skin", "skincare"] },
  { key: "hair", label: "Hair health", tags: ["hair", "iron", "zinc"] },
  { key: "sleep", label: "Sleep support", tags: ["sleep", "magnesium"] },
];
