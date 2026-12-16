# 🌐 관련 정리 노션(Notion)
[Click here](https://adjoining-litter-48a.notion.site/Store-Web-App-2bbc8f83ae60804eb3d2e46fa6bb2584)

---

# 📚 My Bookstore App (MERN Project)

React + Node.js + Express + MongoDB 기반 온라인 서점 웹 애플리케이션입니다. 로그인/회원가입, 도서 카드 UI, 베너, 로그인 사용자 유료 도서 페이지, 비로그인 사용자 무료 도서 조회 등을 포함한 기본적인 풀스택 구조를 갖추고 있습니다.

## 프로젝트 소개

React를 사용해 UI 컴포넌트를 구성했으며, 인증 상태 관리를 위해 Context API를 사용했습니다.
사용자는 계정을 생성/로그인할 수 있습니다. 온라인 도서 조회 기능을 제공하며 로그인 여부에 따라 보호된 페이지에 접근할 수 있습니다. 또한 페이지를 이동하더라도 로그인 상태가 유지되도록 설계했습니다.

---
 
## 🛠 기술 스택
 
| 영역 | 기술 |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS, DaisyUI, Axios, React Hook Form |
| Backend | Node.js, Express 5, REST API |
| Database | MongoDB (Mongoose) |
 
---

## 주요 기능 (Features)

- 🔐 **사용자 회원가입 및 로그인** : 비밀번호는 bcrypt로 해시해 저장
- 📖 **도서 조회**: 비로그인 사용자는 홈에서 무료 도서, 로그인 사용자는 `/course`에서 전체 도서 조회
- 🔄 **로그인 상태 유지**: 로그인한 사용자 정보를 `localStorage`에 저장
- 📚 책 카드 UI
  - 재사용 가능한 컴포넌트 구조
- 💻 반응형 UI
- 🔄 프론트 ↔ 백엔드 통신

---

## 📂 프로젝트 구조

# React frontend

```
frontend
├── 📂 src
│   ├── 📂 components
│   │   ├── Banner.jsx
│   │   ├── Cards.jsx
│   │   ├── Footer.jsx
│   │   ├── Freebook.jsx
│   │   ├── Login.jsx
│   │   ├── Logout.jsx
│   │   ├── Navbar.jsx
│   │   └── Signup.jsx
│   │
│   ├── 📂 context
│   │   └── AuthProvider.jsx
│   │
│   └── 📂 Home
│       └── Home.jsx
```

# React Backend Node.js Server

```
backend
├── 📂 controller
│   ├── book.controller.js
│   └── user.controller.js
│
├── 📂 model
│   ├── book.model.js
│   └── user.model.js
│
├── 📂 route
│   ├── book.route.js
│   └── user.route.js
│
└── index.js
```

---

## 🔧 API 명세

### 🔸 POST /signup

**요청**

```json
{
  "fullname": "test kim",
  "email": "test@example.com",
  "password": "123456"
}
```

**응답 (201)**

```json
{
  "message": "User Created successfully",
  "user": {
    "_id": "72891",
    "fullname": "test kim",
    "email": "test@example.com"
  }
}
```

### 🔸 POST /login

**요청**

```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

**응답 (200)**

```json
{
  "message": "Login successful",
  "user": {
    "_id": "72891",
    "fullname": "test kim",
    "email": "test@example.com"
  }
}
```

---

## 🖥 실행 방법

### 1) 프로젝트 클론

```
git clone https://github.com/chunhj/my-bookstore-app.git
```

### 2) 패키지 설치

```
cd frontend
npm install
```

### 3) 실행

```bash
npm run dev
```

### npm run dev

Runs the app in the development mode.\
Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

---


