// app.js - Application logic, state, rendering, and event handlers

// DOM element cache
const els = {
    screenHome: document.getElementById('screen-home'),
    countdownCard: document.getElementById('countdownCard'),
    daysEl: document.getElementById('days'),
    hoursEl: document.getElementById('hours'),
    minutesEl: document.getElementById('minutes'),
    secondsEl: document.getElementById('seconds'),
    screenBooks: document.getElementById('screen-books'),
    screenPractice: document.getElementById('screen-practice'),
    teachersList: document.getElementById('teachersList'),
    booksList: document.getElementById('booksList'),
    backBtn: document.getElementById('backBtn'),
    headerTitle: document.getElementById('headerTitle'),
    headerTeacherAvatar: document.getElementById('headerTeacherAvatar'),
    selectedTeacherDisplay: document.getElementById('selectedTeacherDisplay'),
    practiceBookTitle: document.getElementById('practiceBookTitle'),
    cardTeacherAvatar: document.getElementById('cardTeacherAvatar'),
    cardTeacherName: document.getElementById('cardTeacherName'),
    questionText: document.getElementById('questionText'),
    answerText: document.getElementById('answerText'),
    answerSection: document.getElementById('answerSection'),
    toggleAnswerBtn: document.getElementById('toggleAnswerBtn'),
    toggleAnswerText: document.getElementById('toggleAnswerText'),
    qCurrent: document.getElementById('qCurrent'),
    qTotal: document.getElementById('qTotal'),
    progressBar: document.getElementById('progressBar'),
    btnPrev: document.getElementById('btnPrev'),
    btnNext: document.getElementById('btnNext'),
    questionsNav: document.getElementById('questionsNav'),
    completionScreen: document.getElementById('completionScreen')
};

// App state
let state = {
    screen: 'home',
    teacher: null,
    book: null,
    questions: [],
    currentIndex: 0,
    showingAnswer: false
};

// Render functions
function renderTeachers() {
    els.teachersList.innerHTML = '';
    const teachers = Object.keys(db);
    
    teachers.forEach(teacher => {
        const count = Object.keys(db[teacher]).length;
        const btn = document.createElement('button');
        btn.className = 'w-full bg-white border border-slate-200 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition flex items-center justify-between group';
        btn.onclick = () => selectTeacher(teacher);
        
        const hasData = count > 0;
        const subtitle = hasData ? `${count} កណ្ឌគម្ពីរ` : 'មិនទាន់មានទិន្នន័យ';
        const opacityClass = hasData ? '' : 'opacity-60 grayscale';
        const avatarImg = teacherProfiles[teacher] || `https://api.dicebear.com/7.x/initials/svg?seed=${teacher}`;

        btn.innerHTML = `
            <div class="flex items-center gap-4 ${opacityClass}">
                <img src="${avatarImg}" alt="${teacher}" class="w-14 h-14 rounded-full shadow-sm bg-blue-50 border border-blue-200 group-hover:border-blue-400 transition">
                <div class="text-left">
                    <h3 class="text-lg font-bold text-slate-800">${teacher}</h3>
                    <p class="text-sm text-slate-500">${subtitle}</p>
                </div>
            </div>
            <i data-lucide="chevron-right" class="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition ${opacityClass}"></i>
        `;
        els.teachersList.appendChild(btn);
    });
    lucide.createIcons();
}

function renderBooks(teacher) {
    els.booksList.innerHTML = '';
    const books = Object.keys(db[teacher]);
    
    if (books.length === 0) {
        els.booksList.innerHTML = `
            <div class="text-center p-8 bg-slate-100 rounded-2xl text-slate-500 mt-4">
                មិនទាន់មានទិន្នន័យសំណួរចម្លើយសម្រាប់លោកគ្រូនេះនៅឡើយទេ
            </div>
        `;
        return;
    }

    books.forEach(book => {
        const qCount = db[teacher][book].length;
        const btn = document.createElement('button');
        btn.className = 'w-full bg-white border border-slate-200 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition flex items-center justify-between group';
        btn.onclick = () => selectBook(book);
        
        btn.innerHTML = `
            <div class="flex items-center gap-4">
                <div class="bg-indigo-100 p-3 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition">
                    <i data-lucide="book" class="w-6 h-6"></i>
                </div>
                <div class="text-left">
                    <h3 class="text-lg font-bold text-slate-800">${book}</h3>
                    <p class="text-sm text-slate-500">${qCount} សំណួរ</p>
                </div>
            </div>
            <i data-lucide="chevron-right" class="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition"></i>
        `;
        els.booksList.appendChild(btn);
    });
    lucide.createIcons();
}

function updatePracticeUI() {
    const q = state.questions[state.currentIndex];
    els.qCurrent.textContent = state.currentIndex + 1;
    els.qTotal.textContent = state.questions.length;
    
    // Progress bar
    const progress = ((state.currentIndex + 1) / state.questions.length) * 100;
    els.progressBar.style.width = `${progress}%`;

    // Setup Profile Header in Card
    els.cardTeacherAvatar.src = teacherProfiles[state.teacher] || `https://api.dicebear.com/7.x/initials/svg?seed=${state.teacher}`;
    els.cardTeacherName.textContent = state.teacher;

    // Text
    els.questionText.textContent = q.q;
    els.answerText.textContent = q.a;

    // Reset Answer visibility
    state.showingAnswer = false;
    els.answerSection.classList.add('hidden');
    els.toggleAnswerText.textContent = 'បង្ហាញចម្លើយ';
    els.toggleAnswerBtn.classList.replace('bg-slate-100', 'bg-blue-50');
    els.toggleAnswerBtn.classList.replace('text-slate-700', 'text-blue-700');

    // Nav buttons and completion screen
    els.btnPrev.disabled = state.currentIndex === 0;
    els.btnNext.disabled = state.currentIndex === state.questions.length - 1;
    
    // Show/hide completion screen
    if (state.currentIndex === state.questions.length - 1) {
        els.questionsNav.classList.add('hidden');
        els.completionScreen.classList.remove('hidden');
    } else {
        els.questionsNav.classList.remove('hidden');
        els.completionScreen.classList.add('hidden');
    }
}

// Action functions
function selectTeacher(teacher) {
    if (Object.keys(db[teacher]).length === 0) return;
    state.teacher = teacher;
    
    els.selectedTeacherDisplay.textContent = `ថ្នាក់៖ ${teacher}`;
    els.headerTeacherAvatar.src = teacherProfiles[teacher] || `https://api.dicebear.com/7.x/initials/svg?seed=${teacher}`;
    
    renderBooks(teacher);
    navigate('books');
}

function selectBook(book) {
    state.book = book;
    state.questions = db[state.teacher][book];
    state.currentIndex = 0;
    els.practiceBookTitle.textContent = book;
    updatePracticeUI();
    navigate('practice');
}

function toggleAnswer() {
    state.showingAnswer = !state.showingAnswer;
    if (state.showingAnswer) {
        els.answerSection.classList.remove('hidden');
        els.answerSection.classList.add('fade-in');
        els.toggleAnswerText.textContent = 'លាក់ចម្លើយ';
        els.toggleAnswerBtn.classList.replace('bg-blue-50', 'bg-slate-100');
        els.toggleAnswerBtn.classList.replace('text-blue-700', 'text-slate-700');
    } else {
        els.answerSection.classList.add('hidden');
        els.answerSection.classList.remove('fade-in');
        els.toggleAnswerText.textContent = 'បង្ហាញចម្លើយ';
        els.toggleAnswerBtn.classList.replace('bg-slate-100', 'bg-blue-50');
        els.toggleAnswerBtn.classList.replace('text-slate-700', 'text-blue-700');
    }
}

function nextQuestion() {
    if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex++;
        updatePracticeUI();
    }
}

function prevQuestion() {
    if (state.currentIndex > 0) {
        state.currentIndex--;
        updatePracticeUI();
    }
}

function goBack() {
    if (state.screen === 'practice') {
        navigate('books');
    } else if (state.screen === 'books') {
        navigate('home');
    }
}

function goBackToTeacher() {
    navigate('books');
}

// Navigation
function navigate(toScreen) {
    // Hide all
    els.screenHome.classList.add('hidden');
    els.screenBooks.classList.add('hidden');
    els.screenPractice.classList.add('hidden');

    state.screen = toScreen;

    if (toScreen === 'home') {
        els.screenHome.classList.remove('hidden');
        els.backBtn.classList.add('hidden');
        els.headerTitle.textContent = 'សាលាគម្ពីរ២០២៦';
    } else if (toScreen === 'books') {
        els.screenBooks.classList.remove('hidden');
        els.backBtn.classList.remove('hidden');
        els.headerTitle.textContent = 'បញ្ជីកណ្ឌគម្ពីរ';
    } else if (toScreen === 'practice') {
        els.screenPractice.classList.remove('hidden');
        els.backBtn.classList.remove('hidden');
        els.headerTitle.textContent = state.book;
    }
}

// Global functions (used by onclick attributes)
window.goBack = goBack;
window.goBackToTeacher = goBackToTeacher;
window.toggleAnswer = toggleAnswer;
window.nextQuestion = nextQuestion;
window.prevQuestion = prevQuestion;
window.selectTeacher = selectTeacher;
window.selectBook = selectBook;
