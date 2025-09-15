
// Simple client-side comment system using localStorage
document.addEventListener('DOMContentLoaded', () => {
  const commentSection = document.getElementById('commentSection');
  if (!commentSection) return;
  const articleId = commentSection.dataset.article;
  const form = document.getElementById('commentForm');
  const nameInput = document.getElementById('commentName');
  const textInput = document.getElementById('commentText');
  const list = document.getElementById('commentsList');
  const storageKey = 'comments_' + articleId;

  function loadComments() {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch(e) {
      return [];
    }
  }
  function saveComments(arr) {
    localStorage.setItem(storageKey, JSON.stringify(arr));
  }
  function timeNow() {
    return new Date().toLocaleString();
  }
  function render() {
    const arr = loadComments();
    if (!arr.length) {
      list.innerHTML = '<p class="meta">No comments yet — be the first to ask about your team!</p>';
      return;
    }
    list.innerHTML = '';
    arr.slice().reverse().forEach(c => {
      const d = document.createElement('div');
      d.className = 'comment';
      d.innerHTML = '<div><strong>'+escapeHtml(c.name)+'</strong> <span class="meta">• '+escapeHtml(c.time)+'</span></div><div>'+escapeHtml(c.text).replace(/\n/g,'<br>')+'</div>';
      list.appendChild(d);
    });
  }
  function escapeHtml(unsafe) {
    return (''+unsafe).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#039;"}[m]));
  }

  // Seed sample comment if empty
  if (!loadComments().length) {
    const seed = [
      {name:'FanMike', text:'Thinking of captaining Mwangi this week — thoughts?', time: timeNow()},
      {name:'Admin', text:'Mwangi has an easy fixture and is in form — good captain choice.', time: timeNow()}
    ];
    saveComments(seed);
  }

  render();

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameInput.value.trim() || 'Anon';
    const text = textInput.value.trim();
    if (!text) return;
    const arr = loadComments();
    arr.push({name, text, time: timeNow()});
    saveComments(arr);
    nameInput.value = '';
    textInput.value = '';
    render();
  });
});
