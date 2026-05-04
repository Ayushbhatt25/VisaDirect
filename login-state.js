(function(){
  var STORAGE_KEY = 'vd_session_user';

  function getLoggedInUser(){
    return localStorage.getItem(STORAGE_KEY);
  }

  function setLoggedInUser(name){
    if(name){
      localStorage.setItem(STORAGE_KEY, name);
    } else {
      clearLoggedInUser();
    }
  }

  function clearLoggedInUser(){
    localStorage.removeItem(STORAGE_KEY);
  }

  function createLogoutAnchor(){
    var anchor = document.createElement('a');
    anchor.href = '#';
    anchor.className = 'btn-login btn-logout';
    anchor.textContent = 'Logout';
    anchor.title = 'Log out of VisaDirect';
    anchor.addEventListener('click', function(event){
      event.preventDefault();
      clearLoggedInUser();
      window.location.href = 'login.html';
    });
    return anchor;
  }

  function updateLoginButtons(){
    var user = getLoggedInUser();
    var loginButtons = Array.prototype.slice.call(document.querySelectorAll('a.btn-login'));
    var logoutButtons = Array.prototype.slice.call(document.querySelectorAll('a.btn-login.btn-logout'));

    if(user){
      if(loginButtons.length){
        loginButtons.forEach(function(btn){
          if(btn.classList.contains('btn-logout')) return;
          btn.textContent = 'Hi, ' + user;
          btn.href = '#';
          btn.title = 'Logged in as ' + user;
          btn.classList.add('logged-in');
          btn.onclick = null;
          btn.addEventListener('click', function(event){ event.preventDefault(); });
        });

        if(!logoutButtons.length){
          var insertAfter = loginButtons[0];
          var logoutAnchor = createLogoutAnchor();
          if(insertAfter && insertAfter.parentNode){
            insertAfter.parentNode.insertBefore(logoutAnchor, insertAfter.nextSibling);
          }
        }
      }
    } else {
      if(loginButtons.length){
        loginButtons.forEach(function(btn){
          if(btn.classList.contains('btn-logout')) return;
          btn.textContent = 'Login';
          btn.href = 'login.html';
          btn.title = 'Sign in to your VisaDirect account';
          btn.classList.remove('logged-in');
          btn.onclick = null;
        });
      }
      logoutButtons.forEach(function(btn){
        btn.parentNode && btn.parentNode.removeChild(btn);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', updateLoginButtons);

  window.loginState = {
    getUser: getLoggedInUser,
    setUser: setLoggedInUser,
    clearUser: clearLoggedInUser,
    refresh: updateLoginButtons
  };
})();
