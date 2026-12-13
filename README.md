# EHMCC भजन टीम

Edinburgh Hindu Mandir & Cultural Centre की भजन मंडली का ऐप — बिना किसी लॉग-इन के।

- ऐप: `index.html` (GitHub Pages से चलता है, फ़ोन की होम स्क्रीन पर ऐप की तरह लगता है)
- डेटा: Firebase Firestore (मुफ़्त) — सेटिंग `firebase-config.js` में
- Firestore Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} { allow read, write: if true; }
  }
}
```
