(function () {
  'use strict';

  // ── Roles ────────────────────────────────────────────
  var ROLES = {
    gm:          { label:'مدير عام',              icon:'👑', color:'#F97316',
                   screens:['*'],
                   canDelete:true,  canAdd:true,  canEdit:true,  canManageUsers:true },

    sales_mgr:   { label:'مدير مبيعات',          icon:'🤝', color:'#EF4444',
                   screens:['index','client-database','task-board','payment-tracker','monthly-report'],
                   viewOnly:['payment-tracker','monthly-report'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

    sales:       { label:'مندوب مبيعات',          icon:'🤝', color:'#F97316',
                   screens:['index','client-database','task-board'],
                   viewOnly:['task-board'],
                   canDelete:false, canAdd:true,  canEdit:false, canManageUsers:false },

    account_dir: { label:'مدير أكونت',            icon:'👤', color:'#6366F1',
                   screens:['index','client-database','content-calendar','social-scheduler','task-board','payment-tracker','monthly-report'],
                   viewOnly:['payment-tracker'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

    account:     { label:'أكونت مانجر',           icon:'👤', color:'#3B82F6',
                   screens:['index','client-database','content-calendar','social-scheduler','task-board','monthly-report'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

    content_mgr: { label:'مدير محتوى',            icon:'✍️', color:'#059669',
                   screens:['index','content-calendar','social-scheduler','task-board','monthly-report'],
                   viewOnly:['monthly-report'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

    copy:        { label:'كوبي رايتر',            icon:'✍️', color:'#10B981',
                   screens:['index','content-calendar','task-board'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

    design:      { label:'مصمم جرافيك',           icon:'🎨', color:'#8B5CF6',
                   screens:['index','content-calendar','task-board'],
                   canDelete:false, canAdd:false, canEdit:true,  canManageUsers:false },

    video:       { label:'مونتير',                icon:'🎬', color:'#EC4899',
                   screens:['index','content-calendar','task-board'],
                   canDelete:false, canAdd:false, canEdit:true,  canManageUsers:false },

    publish:     { label:'ناشر',                  icon:'📤', color:'#06B6D4',
                   screens:['index','content-calendar','social-scheduler','task-board'],
                   canDelete:false, canAdd:false, canEdit:true,  canManageUsers:false },

    ads_mgr:     { label:'مدير إعلانات',          icon:'📣', color:'#DC2626',
                   screens:['index','client-database','task-board','monthly-report'],
                   viewOnly:['client-database'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

    paidads:     { label:'متخصص إعلانات',         icon:'📣', color:'#F59E0B',
                   screens:['index','task-board','monthly-report'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

    finance:     { label:'محاسب',                 icon:'💼', color:'#0EA5E9',
                   screens:['index','client-database','payment-tracker','monthly-report'],
                   viewOnly:['client-database','monthly-report'],
                   canDelete:false, canAdd:true,  canEdit:true,  canManageUsers:false },

  };

  window.SP_ROLES = ROLES;

  window.SP_CAN = function(action) {
    var sess = window.SP_SESSION; if (!sess) return false;
    var role = ROLES[sess.role];  if (!role) return false;
    if (role.screens[0] === '*') return true;
    if (action === 'add')         return !!role.canAdd;
    if (action === 'edit')        return !!role.canEdit;
    if (action === 'delete')      return !!role.canDelete;
    if (action === 'manageUsers') return !!role.canManageUsers;
    return false;
  };

  window.SP_VIEW_ONLY = function(screenKey) {
    var sess = window.SP_SESSION; if (!sess) return true;
    var role = ROLES[sess.role];  if (!role) return true;
    if (role.screens[0] === '*') return false;
    return !!(role.viewOnly && role.viewOnly.indexOf(screenKey) !== -1);
  };

  // ── Default Users ────────────────────────────────────
  var DEFAULT_USERS = [
    {id:'u01', name:'المدير العام',            role:'gm',          active:true},
    {id:'u02', name:'مدير مبيعات',             role:'sales_mgr',   active:true},
    {id:'u03', name:'مندوب مبيعات',            role:'sales',       active:true},
    {id:'u04', name:'مدير أكونت',              role:'account_dir', active:true},
    {id:'u05', name:'أكونت مانجر',             role:'account',     active:true},
    {id:'u06', name:'مدير محتوى',              role:'content_mgr', active:true},
    {id:'u07', name:'كوبي رايتر',              role:'copy',        active:true},
    {id:'u08', name:'مصمم جرافيك',             role:'design',      active:true},
    {id:'u09', name:'مونتير',                  role:'video',       active:true},
    {id:'u10', name:'ناشر',                    role:'publish',     active:true},
    {id:'u11', name:'مدير إعلانات',            role:'ads_mgr',     active:true},
    {id:'u12', name:'متخصص إعلانات مدفوعة',   role:'paidads',     active:true},
    {id:'u13', name:'محاسب',                   role:'finance',     active:true},
  ];

  // ── Navigation ───────────────────────────────────────
  var NAV = [
    { h:'index.html',            i:'🏠', l:'الرئيسية',         k:'index'           },
    { h:'client-database.html',  i:'👥', l:'العملاء',           k:'client-database' },
    { h:'content-calendar.html', i:'📅', l:'كاليندر المحتوى',  k:'content-calendar'},
    { h:'social-scheduler.html', i:'📱', l:'جدولة المنصات',    k:'social-scheduler'},
    { h:'task-board.html',       i:'✅', l:'المهام',            k:'task-board'      },
    { h:'payment-tracker.html',  i:'💰', l:'المدفوعات',         k:'payment-tracker' },
    { h:'monthly-report.html',   i:'📈', l:'التقارير',          k:'monthly-report'  },
    { h:'users.html',            i:'⚙️', l:'المستخدمين',       k:'users'           },
  ];

  // ── Helpers ──────────────────────────────────────────
  var page = (location.pathname.split('/').pop() || 'index.html');
  if (page === 'login.html') return;

  function getSession() {
    try {
      var qs = location.search;
      if (qs && qs.indexOf('uid=') !== -1) {
        var uid = qs.replace(/.*[?&]uid=([^&]*).*/, '$1');
        if (uid) {
          var all = JSON.parse(localStorage.getItem('sp_users') || '[]');
          var u = null;
          for (var i=0; i<all.length; i++) { if (all[i].id===uid){u=all[i];break;} }
          if (!u) { for (var j=0; j<DEFAULT_USERS.length; j++) { if(DEFAULT_USERS[j].id===uid){u=DEFAULT_USERS[j];break;} } }
          if (u && ROLES[u.role]) {
            var sess = {id:u.id, name:u.name, role:u.role, loginAt:new Date().toISOString()};
            localStorage.setItem('sp_session', JSON.stringify(sess));
            try { history.replaceState(null,'',location.pathname); } catch(e){}
            return sess;
          }
        }
      }
    } catch(e){}
    try { return JSON.parse(localStorage.getItem('sp_session')); } catch(e) { return null; }
  }

  function getUsers() {
    var VER='v3', us=[];
    try { us=JSON.parse(localStorage.getItem('sp_users')||'[]'); } catch(e){}
    if (!us.length || localStorage.getItem('sp_users_v')!==VER) {
      localStorage.setItem('sp_users', JSON.stringify(DEFAULT_USERS));
      localStorage.setItem('sp_users_v', VER);
      return DEFAULT_USERS.slice();
    }
    return us;
  }

  function canAccess(roleKey, screenKey) {
    var r=ROLES[roleKey]; if (!r) return false;
    if (r.screens[0]==='*') return true;
    return r.screens.indexOf(screenKey) !== -1;
  }

  function liveData() {
    try {
      var cl  = JSON.parse(localStorage.getItem('sp_clients')  || '[]');
      var tk  = JSON.parse(localStorage.getItem('sp_tasks')    || '[]');
      var inv = JSON.parse(localStorage.getItem('sp_invoices') || '[]');
      var today = new Date().toISOString().split('T')[0];
      return {
        active:  cl.filter(function(c){ return c.status==='active'; }).length,
        open:    tk.filter(function(t){ return t.status!=='done'; }).length,
        overdue: tk.filter(function(t){ return t.due&&t.due<today&&t.status!=='done'; }).length,
        pending: inv.filter(function(i){ return i.status==='pending'||i.status==='overdue'; }).length,
      };
    } catch(e) { return {active:0,open:0,overdue:0,pending:0}; }
  }

  // ── CSS ──────────────────────────────────────────────
  var CSS =
    'body{padding-right:220px!important;box-sizing:border-box!important}' +
    'body.sb-collapsed{padding-right:0!important}' +
    '.topbar,.topbar-nav,.nav,.main-nav{display:none!important}' +
    '.sp-sidebar{position:fixed;right:0;top:0;bottom:0;width:220px;background:#0F172A;border-left:1px solid rgba(255,255,255,.07);display:flex;flex-direction:column;z-index:9000;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:#1E293B #0F172A;transition:transform .25s}' +
    '.sp-sidebar.collapsed{transform:translateX(220px)}' +
    '.sp-toggle{position:fixed;top:13px;right:224px;z-index:9001;width:32px;height:32px;border-radius:8px;background:#0F172A;border:1px solid rgba(255,255,255,.12);color:#94A3B8;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s;font-family:Cairo,sans-serif}' +
    '.sp-toggle:hover{background:#1E293B;color:#fff}' +
    'body.sb-collapsed .sp-toggle{right:8px}' +
    '.sp-mob-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:8999}' +
    '.sp-mob-overlay.open{display:block}' +
    '@media(max-width:768px){' +
      'body{padding-right:0!important}' +
      'body.sb-collapsed{padding-right:0!important}' +
      '.sp-sidebar{transform:translateX(220px);box-shadow:none}' +
      '.sp-sidebar.mob-open{transform:translateX(0)!important;box-shadow:-8px 0 40px rgba(0,0,0,.5)}' +
      '.sp-toggle{right:8px!important;top:10px!important;background:#1E293B}' +
      /* common page layout */
      '.stats-row{grid-template-columns:repeat(2,1fr)!important;padding:10px 12px!important;gap:8px!important}' +
      '.kpi-row{grid-template-columns:repeat(2,1fr)!important}' +
      '.platforms-grid{grid-template-columns:repeat(3,1fr)!important}' +
      '.page-head{flex-direction:column!important;align-items:flex-start!important;gap:10px!important;padding:14px 14px!important}' +
      '.page-head h1{font-size:16px!important}' +
      '.client-sel-wrap{width:100%!important}' +
      '.client-sel{width:100%!important;min-width:unset!important}' +
      '.ph{padding:14px!important;flex-direction:column!important;align-items:flex-start!important;gap:10px!important}' +
      '.toolbar,.posts-toolbar{flex-wrap:wrap!important;padding:10px 12px!important}' +
      '.tab-bar{padding:0 12px 10px!important;flex-wrap:wrap!important}' +
      '.section{padding:0 12px 12px!important}' +
      '.queue-wrap,.posts-wrap,.list-wrap{padding:0 12px 16px!important}' +
      '.stats-strip{padding:12px 14px 0!important;gap:14px!important}' +
      '.user-row{grid-template-columns:40px 1fr 90px 28px!important;gap:8px!important;padding:10px 12px!important}' +
      '.user-row>div:nth-child(4){display:none!important}' +
      '.lh-cell:nth-child(4){display:none!important}' +
      '.list-header{grid-template-columns:40px 1fr 90px 28px!important;padding:8px 12px!important}' +
      'table{min-width:560px}' +
      '.posts-card>div:last-child,.postsTableWrap{overflow-x:auto!important}' +
      '#postsTableWrap{overflow-x:auto}' +
      '.cal-grid{overflow-x:auto!important}' +
      '.month-grid{min-width:560px!important}' +
    '}' +
    '@media(max-width:480px){' +
      '.platforms-grid{grid-template-columns:repeat(2,1fr)!important}' +
      '.stat-val{font-size:20px!important}' +
      '.plt-card .plt-header{height:44px!important}' +
    '}' +
    '.sp-logo{padding:16px 14px 12px;border-bottom:1px solid rgba(255,255,255,.06);font-family:Cairo,sans-serif;font-size:15px;font-weight:900;color:#fff;text-decoration:none;display:flex;align-items:center;gap:8px;flex-shrink:0}' +
    '.sp-logo span{color:#F97316}' +
    '.sp-user-box{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:center;gap:8px;flex-shrink:0}' +
    '.sp-uavatar{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}' +
    '.sp-uname{font-family:Cairo,sans-serif;font-size:12px;font-weight:700;color:#E2E8F0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:110px}' +
    '.sp-urole{font-family:Cairo,sans-serif;font-size:10px;color:#64748B;margin-top:1px}' +
    '.sp-logout{margin-right:auto;background:none;border:none;color:#475569;cursor:pointer;font-size:14px;padding:5px;border-radius:6px;flex-shrink:0;transition:.15s;line-height:1}' +
    '.sp-logout:hover{color:#EF4444;background:rgba(239,68,68,.1)}' +
    '.sp-sec{padding:14px 14px 4px;font-size:9px;font-weight:700;color:#334155;letter-spacing:1.2px;text-transform:uppercase;font-family:Cairo,sans-serif;flex-shrink:0}' +
    '.sp-item{display:flex;align-items:center;gap:9px;padding:9px 12px;margin:1px 8px;border-radius:8px;text-decoration:none;font-family:Cairo,sans-serif;font-size:13px;font-weight:600;color:#94A3B8;transition:.15s;flex-shrink:0}' +
    '.sp-item:hover{background:rgba(255,255,255,.07);color:#fff}' +
    '.sp-item.active{background:#F97316;color:#fff}' +
    '.sp-item .spi{font-size:15px;width:20px;text-align:center;flex-shrink:0}' +
    '.sp-item .spl{flex:1}' +
    '.sp-nbadge{font-size:10px;font-weight:800;padding:1px 6px;border-radius:10px;background:#EF4444;color:#fff;min-width:18px;text-align:center;flex-shrink:0}' +
    '.sp-div{border:none;border-top:1px solid rgba(255,255,255,.05);margin:6px 0;flex-shrink:0}' +
    '.sp-stats{margin:6px 10px 4px;background:rgba(255,255,255,.04);border-radius:10px;border:1px solid rgba(255,255,255,.05);padding:10px 12px;flex-shrink:0}' +
    '.sp-srow{display:flex;justify-content:space-between;align-items:center;font-family:Cairo,sans-serif;font-size:11px;margin-bottom:5px}' +
    '.sp-srow:last-child{margin-bottom:0}' +
    '.sp-srow .k{color:#475569}.sp-srow .v{color:#E2E8F0;font-weight:700}.sp-srow .vw{color:#EF4444;font-weight:700}' +
    '.sp-foot{padding:10px 14px;font-family:Cairo,sans-serif;font-size:10px;color:#334155;text-align:center;flex-shrink:0}' +
    '.sp-logout-btn{margin:8px 10px 12px;width:calc(100% - 20px);padding:9px;background:rgba(239,68,68,.08);color:#EF4444;border:1px solid rgba(239,68,68,.18);border-radius:8px;font-family:Cairo,sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:.15s;display:flex;align-items:center;justify-content:center;gap:6px;margin-top:auto}' +
    '.sp-logout-btn:hover{background:rgba(239,68,68,.18);border-color:#EF4444}' +
    '.sp-lov{position:fixed;inset:0;background:rgba(10,15,28,.97);z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;font-family:Cairo,sans-serif;direction:rtl;animation:spFadeIn .25s}' +
    '@keyframes spFadeIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}' +
    '.sp-lov-logo{font-size:26px;font-weight:900;color:#fff;margin-bottom:4px}' +
    '.sp-lov-logo span{color:#F97316}' +
    '.sp-lov-sub{color:#475569;font-size:12px;margin-bottom:24px}' +
    '.sp-lov-card{background:#1E293B;border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:22px;width:100%;max-width:720px;box-shadow:0 24px 64px rgba(0,0,0,.5)}' +
    '.sp-lov-title{color:#fff;font-size:14px;font-weight:700;margin-bottom:14px;display:flex;align-items:center;gap:8px}' +
    '.sp-lov-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}' +
    '.sp-lov-btn{background:#0F172A;border:1.5px solid rgba(255,255,255,.07);border-radius:10px;padding:14px 10px;cursor:pointer;text-align:center;transition:.2s;font-family:Cairo,sans-serif;width:100%}' +
    '.sp-lov-btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.4)}' +
    '.sp-lov-icon{font-size:26px;margin-bottom:7px}' +
    '.sp-lov-name{font-size:12px;font-weight:700;color:#E2E8F0;margin-bottom:3px}' +
    '.sp-lov-role{font-size:10px;font-weight:600;padding:2px 7px;border-radius:6px;display:inline-block}' +
    '.sp-unauth{position:fixed;inset:0 220px 0 0;background:rgba(241,245,249,.96);display:flex;align-items:center;justify-content:center;z-index:8998;font-family:Cairo,sans-serif;direction:rtl}';

  // ── Login Overlay ─────────────────────────────────────
  function showLoginOverlay() {
    var users = getUsers().filter(function(u){ return u.active; });
    var cards = users.map(function(u){
      var r = ROLES[u.role] || {label:u.role, icon:'👤', color:'#64748B'};
      return '<button class="sp-lov-btn" ' +
        'style="border-color:'+r.color+'22" ' +
        'onmouseover="this.style.borderColor=\''+r.color+'\'" ' +
        'onmouseout="this.style.borderColor=\''+r.color+'22\'" ' +
        'onclick="spLogin(\''+u.id+'\')">' +
        '<div class="sp-lov-icon">'+r.icon+'</div>' +
        '<div class="sp-lov-name">'+u.name+'</div>' +
        '<span class="sp-lov-role" style="background:'+r.color+'20;color:'+r.color+'">'+r.label+'</span>' +
        '</button>';
    }).join('');
    var ov = document.createElement('div');
    ov.className='sp-lov'; ov.id='spLov';
    ov.innerHTML =
      '<div class="sp-lov-logo">🚀 <span>DEXEF</span> Agency</div>' +
      '<p class="sp-lov-sub">نظام إدارة الوكالة</p>' +
      '<div class="sp-lov-card"><div class="sp-lov-title">👋 اختر اسمك للدخول</div>' +
      '<div class="sp-lov-grid">'+cards+'</div></div>';
    document.body.appendChild(ov);
  }

  window.spLogin = function(id) {
    var u = getUsers().find(function(x){ return x.id===id; });
    if (!u) return;
    var sess = {id:u.id, name:u.name, role:u.role, loginAt:new Date().toISOString()};
    localStorage.setItem('sp_session', JSON.stringify(sess));
    var ov = document.getElementById('spLov');
    if (ov) ov.remove();
    window.SP_SESSION = sess;
    document.body.classList.add('sp-role-'+sess.role);
    buildSidebar(sess);
  };

  window.spLogout = function() {
    localStorage.removeItem('sp_session');
    location.href = 'login.html';
  };

  // ── Build Sidebar ─────────────────────────────────────
  function buildSidebar(sess) {
    var r = sess ? (ROLES[sess.role] || {label:'—',icon:'👤',color:'#64748B'}) : {};
    var d = liveData();

    var navHTML = NAV.filter(function(n){
      if (!sess) return false;
      if (n.k==='index') return true;
      return canAccess(sess.role, n.k);
    }).map(function(n){
      var active = (page===n.h) ? ' active' : '';
      var badge  = '';
      if (n.k==='task-board'     && d.overdue>0) badge='<span class="sp-nbadge">'+d.overdue+'</span>';
      if (n.k==='payment-tracker'&& d.pending>0) badge='<span class="sp-nbadge">'+d.pending+'</span>';
      return '<a href="'+n.h+'" class="sp-item'+active+'"><span class="spi">'+n.i+'</span><span class="spl">'+n.l+'</span>'+badge+'</a>';
    }).join('');

    var userBox = sess ?
      '<div class="sp-user-box">' +
        '<div class="sp-uavatar" style="background:'+r.color+'22;color:'+r.color+'">'+r.icon+'</div>' +
        '<div style="flex:1;min-width:0"><div class="sp-uname">'+sess.name+'</div><div class="sp-urole">'+r.label+'</div></div>' +
        '<button class="sp-logout" onclick="spLogout()" title="تسجيل الخروج">🚪</button>' +
      '</div>' : '';

    var today = new Date().toLocaleDateString('ar-EG',{weekday:'long',month:'long',day:'numeric'});
    var stats =
      '<div class="sp-srow"><span class="k">👥 عملاء نشطين</span><span class="v">'+d.active+'</span></div>' +
      '<div class="sp-srow"><span class="k">✅ مهام مفتوحة</span><span class="v">'+d.open+'</span></div>' +
      (d.overdue>0?'<div class="sp-srow"><span class="k">⚠️ متأخرة</span><span class="vw">'+d.overdue+'</span></div>':'') +
      (d.pending>0?'<div class="sp-srow"><span class="k">💳 فواتير معلقة</span><span class="vw">'+d.pending+'</span></div>':'');

    var old = document.getElementById('spSidebar');
    if (old) old.remove();

    document.body.insertAdjacentHTML('beforeend',
      '<div class="sp-sidebar" id="spSidebar">' +
        '<a href="index.html" class="sp-logo">🚀 <span>DEXEF</span></a>' +
        userBox +
        '<div class="sp-sec">القائمة</div>' +
        navHTML +
        '<hr class="sp-div">' +
        '<div class="sp-stats">'+stats+'</div>' +
        '<div class="sp-foot">'+today+'</div>' +
        '<button onclick="spLogout()" class="sp-logout-btn">🚪 تسجيل الخروج</button>' +
      '</div>'
    );

    if (!document.getElementById('spToggle')) {
      var btn = document.createElement('button');
      btn.className='sp-toggle'; btn.id='spToggle'; btn.innerHTML='☰';

      var mobOv = document.createElement('div');
      mobOv.className='sp-mob-overlay'; mobOv.id='spMobOverlay';
      mobOv.onclick = function(){
        var sb=document.getElementById('spSidebar');
        sb.classList.remove('mob-open');
        mobOv.classList.remove('open');
        btn.innerHTML='☰';
      };
      document.body.appendChild(mobOv);

      btn.onclick=function(){
        var isMob = window.innerWidth <= 768;
        var sb=document.getElementById('spSidebar');
        if(isMob){
          var open=sb.classList.toggle('mob-open');
          mobOv.classList.toggle('open', open);
          btn.innerHTML=open?'✕':'☰';
        } else {
          var c=sb.classList.toggle('collapsed');
          document.body.classList.toggle('sb-collapsed',c);
          btn.innerHTML=c?'☰':'✕';
        }
      };
      document.body.appendChild(btn);
    }

    /* close sidebar on nav click (mobile) */
    setTimeout(function(){
      var sb=document.getElementById('spSidebar');
      if(!sb) return;
      sb.querySelectorAll('.sp-item').forEach(function(a){
        a.addEventListener('click',function(){
          if(window.innerWidth<=768){
            sb.classList.remove('mob-open');
            var ov=document.getElementById('spMobOverlay');
            if(ov) ov.classList.remove('open');
          }
        });
      });
    }, 100);

    setTimeout(function(){ if (typeof window.SP_READY==='function') window.SP_READY(sess); }, 0);

    if (sess) {
      var pk = page.replace('.html','');
      if (pk!=='index' && pk!=='' && !canAccess(sess.role, pk)) {
        var ua = document.createElement('div');
        ua.className='sp-unauth'; ua.id='spUnauth';
        ua.innerHTML=
          '<div style="background:#fff;border-radius:16px;padding:40px;text-align:center;border:1px solid #E2E8F0;max-width:380px;box-shadow:0 8px 32px rgba(0,0,0,.08)">' +
          '<div style="font-size:48px;margin-bottom:14px">🔒</div>' +
          '<h2 style="font-size:18px;font-weight:800;color:#1E293B;margin-bottom:8px">غير مصرح بالوصول</h2>' +
          '<p style="color:#64748B;font-size:13px;margin-bottom:20px">هذه الشاشة ليست ضمن صلاحيات <strong>'+r.label+'</strong></p>' +
          '<a href="index.html" style="background:#F97316;color:#fff;padding:10px 24px;border-radius:8px;text-decoration:none;font-size:13px;font-weight:700;display:inline-block">← الرئيسية</a>' +
          '</div>';
        document.body.appendChild(ua);
      }
    }
  }

  // ── Init ─────────────────────────────────────────────
  function init() {
    if (!document.getElementById('spNavCss')) {
      var st=document.createElement('style');
      st.id='spNavCss'; st.textContent=CSS;
      document.head.appendChild(st);
    }
    var sess = getSession();
    if (!sess) { showLoginOverlay(); }
    else {
      window.SP_SESSION = sess;
      document.body.classList.add('sp-role-'+sess.role);
      if (ROLES[sess.role]&&ROLES[sess.role].canDelete) document.body.classList.add('sp-can-delete');
      buildSidebar(sess);
    }
  }

  /* wrap tables for mobile scroll */
  function wrapTables(){
    document.querySelectorAll('table').forEach(function(t){
      if(t.parentElement && t.parentElement.classList.contains('tbl-scroll')) return;
      var w=document.createElement('div');
      w.className='tbl-scroll';
      w.style.cssText='overflow-x:auto;-webkit-overflow-scrolling:touch;width:100%';
      t.parentNode.insertBefore(w,t);
      w.appendChild(t);
    });
  }

  if (document.readyState==='loading') { document.addEventListener('DOMContentLoaded',function(){ init(); setTimeout(wrapTables,300); }); }
  else { init(); setTimeout(wrapTables,300); }

})();

