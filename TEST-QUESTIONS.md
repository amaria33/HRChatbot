# 🧪 Test Questions for HR Chatbot

Use these questions to test the chatbot's search capabilities.

---

## 🚒 **Firefighter / IAFF Questions**

Try these variations:

### Work Schedule:

- "What is the work schedule for firefighters?"
- "How many hours do firefighters work?"
- "What shifts do firefighters work?"
- "Do firefighters work 24 hour shifts?"
- "What is the IAFF work schedule?"

### Pay & Compensation:

- "How much do firefighters make?"
- "What is firefighter salary?"
- "What are the wage increases for IAFF?"
- "Do firefighters get longevity pay?"
- "What is the paramedic premium?"

### Overtime:

- "How is overtime calculated for firefighters?"
- "What is firefighter overtime?"
- "How does FLSA 7(k) work?"
- "What is callback pay for firefighters?"

### Leave & Time Off:

- "How much vacation do firefighters get?"
- "What is firefighter sick leave?"
- "Do firefighters get holiday pay?"

### Benefits:

- "What health insurance do firefighters pay?"
- "What is the KPERS KP&F plan?"
- "What retirement benefits do firefighters get?"

---

## 👷 **AFSCME / Public Works Questions**

### Wages:

- "What are AFSCME wage increases?"
- "What is the pay raise for public works?"
- "Do AFSCME employees get longevity pay?"

### Overtime:

- "How is overtime calculated for AFSCME?"
- "What is AFSCME overtime pay?"
- "Do public works employees get double time?"
- "What is compensatory time?"
- "What is standby pay?"

### Shifts:

- "What is the shift differential?"
- "Do second shift workers get extra pay?"
- "How much is third shift differential?"

### Leave:

- "How much vacation do AFSCME employees earn?"
- "What is AFSCME sick leave?"
- "How many holidays does AFSCME get?"
- "What is personal leave?"

### Benefits:

- "What does AFSCME pay for health insurance?"
- "What is the KPERS retirement plan?"
- "How does AFSCME retirement work?"

---

## 🏥 **General Benefits Questions**

### Health Insurance:

- "What health insurance is available?"
- "How much do employees pay for insurance?"
- "What dental insurance is offered?"
- "Is vision insurance available?"

### Retirement:

- "How does KPERS work?"
- "When can I retire?"
- "What is the retirement payout?"
- "How much does sick leave payout?"

### Leave:

- "What is FMLA?"
- "How much parental leave is available?"
- "What is bereavement leave?"
- "Can I get military leave?"

---

## 📋 **Policy Questions**

### Work Rules:

- "What is the probationary period?"
- "What is remote work policy?"
- "Can I work from home?"

### Comparison Questions:

- "Compare overtime between AFSCME and IAFF"
- "What's the difference in vacation?"
- "Who pays more for insurance?"

---

## 🎯 **Testing Strategy**

### **Phase 1: Direct Questions**

Start with simple, direct questions:

```
"What is firefighter overtime?"
"How much vacation do employees get?"
"What holidays are observed?"
```

### **Phase 2: Natural Language**

Try more conversational questions:

```
"How many hours do firefighters work per week?"
"When can I retire?"
"Do I get paid extra for working nights?"
```

### **Phase 3: Complex Questions**

Test understanding:

```
"If I'm a firefighter with 10 years service, how much vacation do I get?"
"What happens if I work on Christmas as an AFSCME employee?"
"Compare health insurance costs between unions"
```

### **Phase 4: Edge Cases**

Try tricky questions:

```
"What about contractors?" (should say not found)
"Can I get a raise?" (should reference wage increases)
"Tell me everything" (too broad, should ask to be specific)
```

---

## 🔍 **Using Browser Console**

Open console (F12) to see debug info:

1. **Check query expansion:**

   ```
   Search query: "firefighter" -> "firefighter IAFF fire department"
   ```

2. **Check results found:**

   ```
   Found 12 results
   ```

3. **Check chunks loaded:**
   ```
   Documents: 8, Chunks: 50+
   ```

---

## ✅ **Expected Results**

### Good Answers Should Include:

- ✅ Relevant information
- ✅ Specific numbers/details
- ✅ Citation chips (yellow buttons)
- ✅ Document source

### "Not Found" Is OK For:

- ❌ Topics not in documents
- ❌ Too vague questions
- ❌ Irrelevant queries

---

## 🐛 **Troubleshooting**

### "Not found" for obvious questions:

**Check:**

1. Are documents loaded? (status badge)
2. Any filters active? (clear them)
3. Console shows search query?
4. Try simpler keywords

### Wrong information in answer:

**Check:**

1. Is the source citation correct?
2. Click citation to verify source
3. Check if multiple docs have conflicting info

### No citations shown:

**Check:**

1. Browser console for errors
2. Results array not empty
3. Citations clickable?

---

## 💡 **Tips for Better Results**

### ✅ DO:

- Use specific terms (firefighter, AFSCME, overtime)
- Ask about policies, benefits, pay
- Include job title or union name
- Ask one thing at a time

### ❌ AVOID:

- Very vague questions ("tell me about HR")
- Questions outside HR scope ("where is the office?")
- Multiple questions in one ("overtime AND vacation AND pay")

---

## 📊 **Success Metrics**

Test 20-30 questions and track:

| Metric               | Target |
| -------------------- | ------ |
| **Found answers**    | 80%+   |
| **Relevant answers** | 90%+   |
| **Has citations**    | 100%   |
| **Accurate info**    | 95%+   |

---

## 🎉 **Next Steps**

After testing:

1. **If results are good** ✅

   - Start adding your real documents
   - Train staff on asking questions
   - Share with HR team

2. **If results need improvement** 🔧
   - Upload full sample documents (not just manifest)
   - Add more synonyms to `expandQuery()` function
   - Adjust search threshold
   - Consider Python scraping + semantic search

---

**Start testing now with the questions above!** 🚀
