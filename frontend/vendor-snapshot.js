(() => {
  var yg = Object.create;
  var wi = Object.defineProperty;
  var vg = Object.getOwnPropertyDescriptor;
  var bg = Object.getOwnPropertyNames;
  var Ag = Object.getPrototypeOf, Tg = Object.prototype.hasOwnProperty;
  var Ha = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var wg = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function") for (let u of bg(a)) !Tg.call(e, u) && u !== t && wi(e, u, { get: () => a[u], enumerable: !(l = vg(a, u)) || l.enumerable });
    return e;
  };
  var ae = (e, a, t) => (t = e != null ? yg(Ag(e)) : {}, wg(a || !e || !e.__esModule ? wi(t, "default", { value: e, enumerable: true }) : t, e));
  var Ni = Ha((O) => {
    "use strict";
    var ed = /* @__PURE__ */ Symbol.for("react.transitional.element"), Mg = /* @__PURE__ */ Symbol.for("react.portal"), Rg = /* @__PURE__ */ Symbol.for("react.fragment"), Dg = /* @__PURE__ */ Symbol.for("react.strict_mode"), kg = /* @__PURE__ */ Symbol.for("react.profiler"), Bg = /* @__PURE__ */ Symbol.for("react.consumer"), Eg = /* @__PURE__ */ Symbol.for("react.context"), Og = /* @__PURE__ */ Symbol.for("react.forward_ref"), qg = /* @__PURE__ */ Symbol.for("react.suspense"), zg = /* @__PURE__ */ Symbol.for("react.memo"), Bi = /* @__PURE__ */ Symbol.for("react.lazy"), Ug = /* @__PURE__ */ Symbol.for("react.activity"), Hg = /* @__PURE__ */ Symbol.for("react.view_transition"), Mi = Symbol.iterator;
    function Pg(e) {
      return e === null || typeof e != "object" ? null : (e = Mi && e[Mi] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var Ei = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } }, Oi = Object.assign, qi = {};
    function ql(e, a, t) {
      this.props = e, this.context = a, this.refs = qi, this.updater = t || Ei;
    }
    ql.prototype.isReactComponent = {};
    ql.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    ql.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function zi() {
    }
    zi.prototype = ql.prototype;
    function ad(e, a, t) {
      this.props = e, this.context = a, this.refs = qi, this.updater = t || Ei;
    }
    var td = ad.prototype = new zi();
    td.constructor = ad;
    Oi(td, ql.prototype);
    td.isPureReactComponent = true;
    var Ri = Array.isArray;
    function $r() {
    }
    var te = { H: null, A: null, T: null, S: null }, Ui = Object.prototype.hasOwnProperty;
    function ld(e, a, t) {
      var l = t.ref;
      return { $$typeof: ed, type: e, key: a, ref: l !== void 0 ? l : null, props: t };
    }
    function Ng(e, a) {
      return ld(e.type, a, e.props);
    }
    function ud(e) {
      return typeof e == "object" && e !== null && e.$$typeof === ed;
    }
    function _g(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var Di = /\/+/g;
    function Wr(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? _g("" + e.key) : a.toString(36);
    }
    function Fg(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then($r, $r) : (e.status = "pending", e.then(function(a) {
            e.status === "pending" && (e.status = "fulfilled", e.value = a);
          }, function(a) {
            e.status === "pending" && (e.status = "rejected", e.reason = a);
          })), e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw e.reason;
          }
      }
      throw e;
    }
    function Ol(e, a, t, l, u) {
      var o = typeof e;
      (o === "undefined" || o === "boolean") && (e = null);
      var f = false;
      if (e === null) f = true;
      else switch (o) {
        case "bigint":
        case "string":
        case "number":
          f = true;
          break;
        case "object":
          switch (e.$$typeof) {
            case ed:
            case Mg:
              f = true;
              break;
            case Bi:
              return f = e._init, Ol(f(e._payload), a, t, l, u);
          }
      }
      if (f) return u = u(e), f = l === "" ? "." + Wr(e, 0) : l, Ri(u) ? (t = "", f != null && (t = f.replace(Di, "$&/") + "/"), Ol(u, a, t, "", function(s) {
        return s;
      })) : u != null && (ud(u) && (u = Ng(u, t + (u.key == null || e && e.key === u.key ? "" : ("" + u.key).replace(Di, "$&/") + "/") + f)), a.push(u)), 1;
      f = 0;
      var r = l === "" ? "." : l + ":";
      if (Ri(e)) for (var d = 0; d < e.length; d++) l = e[d], o = r + Wr(l, d), f += Ol(l, a, t, o, u);
      else if (d = Pg(e), typeof d == "function") for (e = d.call(e), d = 0; !(l = e.next()).done; ) l = l.value, o = r + Wr(l, d++), f += Ol(l, a, t, o, u);
      else if (o === "object") {
        if (typeof e.then == "function") return Ol(Fg(e), a, t, l, u);
        throw a = String(e), Error("Objects are not valid as a React child (found: " + (a === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
      }
      return f;
    }
    function ef(e, a, t) {
      if (e == null) return e;
      var l = [], u = 0;
      return Ol(e, l, "", "", function(o) {
        return a.call(t, o, u++);
      }), l;
    }
    function Gg(e) {
      if (e._status === -1) {
        var a = e._result, t = a();
        t.then(function(l) {
          (e._status === 0 || e._status === -1) && (e._status = 1, e._result = l, t.status === void 0 && (t.status = "fulfilled", t.value = l));
        }, function(l) {
          (e._status === 0 || e._status === -1) && (e._status = 2, e._result = l, t.status === void 0 && (t.status = "rejected", t.reason = l));
        }), e._status === -1 && (e._status = 0, e._result = t);
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var ki = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var a = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e), error: e });
        if (!window.dispatchEvent(a)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    };
    function Hi(e) {
      var a = te.T, t = {};
      t.types = a !== null ? a.types : null, te.T = t;
      try {
        var l = e(), u = te.S;
        u !== null && u(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then($r, ki);
      } catch (o) {
        ki(o);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), te.T = a;
      }
    }
    function Pi(e) {
      var a = te.T;
      if (a !== null) {
        var t = a.types;
        t === null ? a.types = [e] : t.indexOf(e) === -1 && t.push(e);
      } else Hi(Pi.bind(null, e));
    }
    var Vg = { map: ef, forEach: function(e, a, t) {
      ef(e, function() {
        a.apply(this, arguments);
      }, t);
    }, count: function(e) {
      var a = 0;
      return ef(e, function() {
        a++;
      }), a;
    }, toArray: function(e) {
      return ef(e, function(a) {
        return a;
      }) || [];
    }, only: function(e) {
      if (!ud(e)) throw Error("React.Children.only expected to receive a single React element child.");
      return e;
    } };
    O.Activity = Ug;
    O.Children = Vg;
    O.Component = ql;
    O.Fragment = Rg;
    O.Profiler = kg;
    O.PureComponent = ad;
    O.StrictMode = Dg;
    O.Suspense = qg;
    O.ViewTransition = Hg;
    O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = te;
    O.__COMPILER_RUNTIME = { __proto__: null, c: function(e) {
      return te.H.useMemoCache(e);
    } };
    O.addTransitionType = Pi;
    O.cache = function(e) {
      return function() {
        return e.apply(null, arguments);
      };
    };
    O.cacheSignal = function() {
      return null;
    };
    O.cloneElement = function(e, a, t) {
      if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
      var l = Oi({}, e.props), u = e.key;
      if (a != null) for (o in a.key !== void 0 && (u = "" + a.key), a) !Ui.call(a, o) || o === "key" || o === "__self" || o === "__source" || o === "ref" && a.ref === void 0 || (l[o] = a[o]);
      var o = arguments.length - 2;
      if (o === 1) l.children = t;
      else if (1 < o) {
        for (var f = Array(o), r = 0; r < o; r++) f[r] = arguments[r + 2];
        l.children = f;
      }
      return ld(e.type, u, l);
    };
    O.createContext = function(e) {
      return e = { $$typeof: Eg, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null }, e.Provider = e, e.Consumer = { $$typeof: Bg, _context: e }, e;
    };
    O.createElement = function(e, a, t) {
      var l, u = {}, o = null;
      if (a != null) for (l in a.key !== void 0 && (o = "" + a.key), a) Ui.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (u[l] = a[l]);
      var f = arguments.length - 2;
      if (f === 1) u.children = t;
      else if (1 < f) {
        for (var r = Array(f), d = 0; d < f; d++) r[d] = arguments[d + 2];
        u.children = r;
      }
      if (e && e.defaultProps) for (l in f = e.defaultProps, f) u[l] === void 0 && (u[l] = f[l]);
      return ld(e, o, u);
    };
    O.createRef = function() {
      return { current: null };
    };
    O.forwardRef = function(e) {
      return { $$typeof: Og, render: e };
    };
    O.isValidElement = ud;
    O.lazy = function(e) {
      return { $$typeof: Bi, _payload: { _status: -1, _result: e }, _init: Gg };
    };
    O.memo = function(e, a) {
      return { $$typeof: zg, type: e, compare: a === void 0 ? null : a };
    };
    O.startTransition = Hi;
    O.unstable_useCacheRefresh = function() {
      return te.H.useCacheRefresh();
    };
    O.use = function(e) {
      return te.H.use(e);
    };
    O.useActionState = function(e, a, t) {
      return te.H.useActionState(e, a, t);
    };
    O.useCallback = function(e, a) {
      return te.H.useCallback(e, a);
    };
    O.useContext = function(e) {
      return te.H.useContext(e);
    };
    O.useDebugValue = function() {
    };
    O.useDeferredValue = function(e, a) {
      return te.H.useDeferredValue(e, a);
    };
    O.useEffect = function(e, a) {
      return te.H.useEffect(e, a);
    };
    O.useEffectEvent = function(e) {
      return te.H.useEffectEvent(e);
    };
    O.useId = function() {
      return te.H.useId();
    };
    O.useImperativeHandle = function(e, a, t) {
      return te.H.useImperativeHandle(e, a, t);
    };
    O.useInsertionEffect = function(e, a) {
      return te.H.useInsertionEffect(e, a);
    };
    O.useLayoutEffect = function(e, a) {
      return te.H.useLayoutEffect(e, a);
    };
    O.useMemo = function(e, a) {
      return te.H.useMemo(e, a);
    };
    O.useOptimistic = function(e, a) {
      return te.H.useOptimistic(e, a);
    };
    O.useReducer = function(e, a, t) {
      return te.H.useReducer(e, a, t);
    };
    O.useRef = function(e) {
      return te.H.useRef(e);
    };
    O.useState = function(e) {
      return te.H.useState(e);
    };
    O.useSyncExternalStore = function(e, a, t) {
      return te.H.useSyncExternalStore(e, a, t);
    };
    O.useTransition = function() {
      return te.H.useTransition();
    };
    O.version = "19.3.1";
  });
  var de = Ha((Fv, _i) => {
    "use strict";
    _i.exports = Ni();
  });
  var Gi = Ha((af) => {
    "use strict";
    var Xg = /* @__PURE__ */ Symbol.for("react.transitional.element"), jg = /* @__PURE__ */ Symbol.for("react.fragment");
    function Fi(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var u in a) u !== "key" && (t[u] = a[u]);
      } else t = a;
      return a = t.ref, { $$typeof: Xg, type: e, key: l, ref: a !== void 0 ? a : null, props: t };
    }
    af.Fragment = jg;
    af.jsx = Fi;
    af.jsxs = Fi;
  });
  var Pu = Ha((Vv, Vi) => {
    "use strict";
    Vi.exports = Gi();
  });
  var ec = Ha((fe) => {
    "use strict";
    function dd(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, u = e[l];
        if (0 < tf(u, a)) e[l] = a, e[t] = u, t = l;
        else break e;
      }
    }
    function Pa(e) {
      return e.length === 0 ? null : e[0];
    }
    function uf(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, u = e.length, o = u >>> 1; l < o; ) {
          var f = 2 * (l + 1) - 1, r = e[f], d = f + 1, s = e[d];
          if (0 > tf(r, t)) d < u && 0 > tf(s, r) ? (e[l] = s, e[d] = t, l = d) : (e[l] = r, e[f] = t, l = f);
          else if (d < u && 0 > tf(s, t)) e[l] = s, e[d] = t, l = d;
          else break e;
        }
      }
      return a;
    }
    function tf(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    fe.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Xi = performance, fe.unstable_now = function() {
      return Xi.now();
    }) : (od = Date, ji = od.now(), fe.unstable_now = function() {
      return od.now() - ji;
    });
    var Xi, od, ji, ut = [], At = [], Yg = 1, pa = null, He = 3, sd = false, Nu = false, _u = false, nd = false, Qi = typeof setTimeout == "function" ? setTimeout : null, Ki = typeof clearTimeout == "function" ? clearTimeout : null, Yi = typeof setImmediate < "u" ? setImmediate : null;
    function lf(e) {
      for (var a = Pa(At); a !== null; ) {
        if (a.callback === null) uf(At);
        else if (a.startTime <= e) uf(At), a.sortIndex = a.expirationTime, dd(ut, a);
        else break;
        a = Pa(At);
      }
    }
    function id(e) {
      if (_u = false, lf(e), !Nu) if (Pa(ut) !== null) Nu = true, Ul || (Ul = true, zl());
      else {
        var a = Pa(At);
        a !== null && cd(id, a.startTime - e);
      }
    }
    var Ul = false, Fu = -1, Ji = 5, Wi = -1;
    function $i() {
      return nd ? true : !(fe.unstable_now() - Wi < Ji);
    }
    function fd() {
      if (nd = false, Ul) {
        var e = fe.unstable_now();
        Wi = e;
        var a = true;
        try {
          e: {
            Nu = false, _u && (_u = false, Ki(Fu), Fu = -1), sd = true;
            var t = He;
            try {
              a: {
                for (lf(e), pa = Pa(ut); pa !== null && !(pa.expirationTime > e && $i()); ) {
                  var l = pa.callback;
                  if (typeof l == "function") {
                    pa.callback = null, He = pa.priorityLevel;
                    var u = l(pa.expirationTime <= e);
                    if (e = fe.unstable_now(), typeof u == "function") {
                      pa.callback = u, lf(e), a = true;
                      break a;
                    }
                    pa === Pa(ut) && uf(ut), lf(e);
                  } else uf(ut);
                  pa = Pa(ut);
                }
                if (pa !== null) a = true;
                else {
                  var o = Pa(At);
                  o !== null && cd(id, o.startTime - e), a = false;
                }
              }
              break e;
            } finally {
              pa = null, He = t, sd = false;
            }
            a = void 0;
          }
        } finally {
          a ? zl() : Ul = false;
        }
      }
    }
    var zl;
    typeof Yi == "function" ? zl = function() {
      Yi(fd);
    } : typeof MessageChannel < "u" ? (rd = new MessageChannel(), Zi = rd.port2, rd.port1.onmessage = fd, zl = function() {
      Zi.postMessage(null);
    }) : zl = function() {
      Qi(fd, 0);
    };
    var rd, Zi;
    function cd(e, a) {
      Fu = Qi(function() {
        e(fe.unstable_now());
      }, a);
    }
    fe.unstable_IdlePriority = 5;
    fe.unstable_ImmediatePriority = 1;
    fe.unstable_LowPriority = 4;
    fe.unstable_NormalPriority = 3;
    fe.unstable_Profiling = null;
    fe.unstable_UserBlockingPriority = 2;
    fe.unstable_cancelCallback = function(e) {
      e.callback = null;
    };
    fe.unstable_forceFrameRate = function(e) {
      0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ji = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    fe.unstable_getCurrentPriorityLevel = function() {
      return He;
    };
    fe.unstable_next = function(e) {
      switch (He) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = He;
      }
      var t = He;
      He = a;
      try {
        return e();
      } finally {
        He = t;
      }
    };
    fe.unstable_requestPaint = function() {
      nd = true;
    };
    fe.unstable_runWithPriority = function(e, a) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var t = He;
      He = e;
      try {
        return a();
      } finally {
        He = t;
      }
    };
    fe.unstable_scheduleCallback = function(e, a, t) {
      var l = fe.unstable_now();
      switch (typeof t == "object" && t !== null ? (t = t.delay, t = typeof t == "number" && 0 < t ? l + t : l) : t = l, e) {
        case 1:
          var u = -1;
          break;
        case 2:
          u = 250;
          break;
        case 5:
          u = 1073741823;
          break;
        case 4:
          u = 1e4;
          break;
        default:
          u = 5e3;
      }
      return u = t + u, e = { id: Yg++, callback: a, priorityLevel: e, startTime: t, expirationTime: u, sortIndex: -1 }, t > l ? (e.sortIndex = t, dd(At, e), Pa(ut) === null && e === Pa(At) && (_u ? (Ki(Fu), Fu = -1) : _u = true, cd(id, t - l))) : (e.sortIndex = u, dd(ut, e), Nu || sd || (Nu = true, Ul || (Ul = true, zl()))), e;
    };
    fe.unstable_shouldYield = $i;
    fe.unstable_wrapCallback = function(e) {
      var a = He;
      return function() {
        var t = He;
        He = a;
        try {
          return e.apply(this, arguments);
        } finally {
          He = t;
        }
      };
    };
  });
  var tc = Ha((jv, ac) => {
    "use strict";
    ac.exports = ec();
  });
  var oc = Ha((Pe) => {
    "use strict";
    var Zg = de();
    function uc(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++) a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function Tt() {
    }
    var Fe = { d: { f: Tt, r: function() {
      throw Error(uc(522));
    }, D: Tt, C: Tt, L: Tt, m: Tt, X: Tt, S: Tt, M: Tt }, p: 0, findDOMNode: null }, Qg = /* @__PURE__ */ Symbol.for("react.portal"), Kg = /* @__PURE__ */ Symbol.for("react.recoverable"), lc = /* @__PURE__ */ Symbol.for("react.optimistic_key");
    function Jg(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return { $$typeof: Qg, key: l == null ? null : l === lc ? lc : "" + l, children: e, containerInfo: a, implementation: t };
    }
    var Gu = Zg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function of(e, a) {
      if (e === "font") return "";
      if (typeof a == "string") return a === "use-credentials" ? a : "";
    }
    Pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Fe;
    Pe.browser = function(e) {
      return { $$typeof: Kg, _reason: e };
    };
    Pe.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11) throw Error(uc(299));
      return Jg(e, a, null, t);
    };
    Pe.flushSync = function(e) {
      var a = Gu.T, t = Fe.p;
      try {
        if (Gu.T = null, Fe.p = 2, e) return e();
      } finally {
        Gu.T = a, Fe.p = t, Fe.d.f();
      }
    };
    Pe.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, Fe.d.C(e, a));
    };
    Pe.prefetchDNS = function(e) {
      typeof e == "string" && Fe.d.D(e);
    };
    Pe.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = of(t, a.crossOrigin), u = typeof a.integrity == "string" ? a.integrity : void 0, o = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? Fe.d.S(e, typeof a.precedence == "string" ? a.precedence : void 0, { crossOrigin: l, integrity: u, fetchPriority: o }) : t === "script" && Fe.d.X(e, { crossOrigin: l, integrity: u, fetchPriority: o, nonce: typeof a.nonce == "string" ? a.nonce : void 0 });
      }
    };
    Pe.preinitModule = function(e, a) {
      if (typeof e == "string") if (typeof a == "object" && a !== null) {
        if (a.as == null || a.as === "script") {
          var t = of(a.as, a.crossOrigin);
          Fe.d.M(e, { crossOrigin: t, integrity: typeof a.integrity == "string" ? a.integrity : void 0, nonce: typeof a.nonce == "string" ? a.nonce : void 0, fetchPriority: typeof a.fetchPriority == "string" ? a.fetchPriority : void 0 });
        }
      } else a == null && Fe.d.M(e);
    };
    Pe.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = of(t, a.crossOrigin);
        Fe.d.L(e, t, { crossOrigin: l, integrity: typeof a.integrity == "string" ? a.integrity : void 0, nonce: typeof a.nonce == "string" ? a.nonce : void 0, type: typeof a.type == "string" ? a.type : void 0, fetchPriority: typeof a.fetchPriority == "string" ? a.fetchPriority : void 0, referrerPolicy: typeof a.referrerPolicy == "string" ? a.referrerPolicy : void 0, imageSrcSet: typeof a.imageSrcSet == "string" ? a.imageSrcSet : void 0, imageSizes: typeof a.imageSizes == "string" ? a.imageSizes : void 0, media: typeof a.media == "string" ? a.media : void 0 });
      }
    };
    Pe.preloadModule = function(e, a) {
      if (typeof e == "string") if (a) {
        var t = of(a.as, a.crossOrigin);
        Fe.d.m(e, { as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0, crossOrigin: t, integrity: typeof a.integrity == "string" ? a.integrity : void 0, nonce: typeof a.nonce == "string" ? a.nonce : void 0, fetchPriority: typeof a.fetchPriority == "string" ? a.fetchPriority : void 0 });
      } else Fe.d.m(e);
    };
    Pe.requestFormReset = function(e) {
      Fe.d.r(e);
    };
    Pe.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    Pe.useFormState = function(e, a, t) {
      return Gu.H.useFormState(e, a, t);
    };
    Pe.useFormStatus = function() {
      return Gu.H.useHostTransitionStatus();
    };
    Pe.version = "19.3.1";
  });
  var md = Ha((Zv, rc) => {
    "use strict";
    function fc() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fc);
      } catch (e) {
        console.error(e);
      }
    }
    fc(), rc.exports = oc();
  });
  var Yh = Ha((_r) => {
    "use strict";
    var Se = tc(), jm = de(), Wg = md();
    function C(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++) a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function Ym(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function ko(e) {
      for (var a = e, t = a; t && !t.alternate; ) a = t, (a.flags & 4098) !== 0 && (e = a.return), t = a.return;
      for (; a.return; ) a = a.return;
      return a.tag === 3 ? e : null;
    }
    function Zm(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Qm(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function dc(e) {
      if (ko(e) !== e) throw Error(C(188));
    }
    function $g(e) {
      var a = e.alternate;
      if (!a) {
        if (a = ko(e), a === null) throw Error(C(188));
        return a !== e ? null : e;
      }
      for (var t = e, l = a; ; ) {
        var u = t.return;
        if (u === null) break;
        var o = u.alternate;
        if (o === null) {
          if (l = u.return, l !== null) {
            t = l;
            continue;
          }
          break;
        }
        if (u.child === o.child) {
          for (o = u.child; o; ) {
            if (o === t) return dc(u), e;
            if (o === l) return dc(u), a;
            o = o.sibling;
          }
          throw Error(C(188));
        }
        if (t.return !== l.return) t = u, l = o;
        else {
          for (var f = false, r = u.child; r; ) {
            if (r === t) {
              f = true, t = u, l = o;
              break;
            }
            if (r === l) {
              f = true, l = u, t = o;
              break;
            }
            r = r.sibling;
          }
          if (!f) {
            for (r = o.child; r; ) {
              if (r === t) {
                f = true, t = o, l = u;
                break;
              }
              if (r === l) {
                f = true, l = o, t = u;
                break;
              }
              r = r.sibling;
            }
            if (!f) throw Error(C(189));
          }
        }
        if (t.alternate !== l) throw Error(C(190));
      }
      if (t.tag !== 3) throw Error(C(188));
      return t.stateNode.current === t ? e : a;
    }
    function Km(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = Km(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    function We(e, a, t, l, u, o) {
      for (; e !== null; ) {
        if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && t(e, l, u, o) || (e.tag !== 22 || e.memoizedState === null) && (a || e.tag !== 5 && e.tag !== 27) && We(e.child, a, t, l, u, o)) return true;
        e = e.sibling;
      }
      return false;
    }
    function Tl(e) {
      for (e = e.return; e !== null; ) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function sc(e) {
      var a = false;
      for (e = e.return; e !== null && (e.tag === 4 && (a = true), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); ) e = e.return;
      return a;
    }
    function Jm(e) {
      var a = [null, null], t = Tl(e);
      return t === null || Wm(a, e, t.child, { foundSelf: false }), a;
    }
    function Wm(e, a, t, l) {
      for (; t !== null; ) {
        if (t === a) l.foundSelf = true;
        else if (t.tag === 5 || t.tag === 27 || t.tag === 6) {
          if (l.foundSelf) return e[1] = t, true;
          e[0] = t;
        } else if ((t.tag !== 22 || t.memoizedState === null) && Wm(e, a, t.child, l)) return true;
        t = t.sibling;
      }
      return false;
    }
    function Ce(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error(C(559));
      }
    }
    var Vl = null, Xd = null;
    function eC(e, a, t) {
      return e === t ? true : e === a ? (Vl = e, true) : false;
    }
    function aC(e, a, t) {
      return e === t ? (Xd = e, false) : e === a ? (Xd !== null && (Vl = e), true) : false;
    }
    function nc(e) {
      if (e === null) return null;
      do
        e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function jd(e, a, t) {
      for (var l = 0, u = e; u; u = t(u)) l++;
      u = 0;
      for (var o = a; o; o = t(o)) u++;
      for (; 0 < l - u; ) e = t(e), l--;
      for (; 0 < u - l; ) a = t(a), u--;
      for (; l--; ) {
        if (e === a || a !== null && e === a.alternate) return e;
        e = t(e), a = t(a);
      }
      return null;
    }
    var ee = Object.assign, tC = /* @__PURE__ */ Symbol.for("react.element"), ff = /* @__PURE__ */ Symbol.for("react.transitional.element"), Ku = /* @__PURE__ */ Symbol.for("react.portal"), Xl = /* @__PURE__ */ Symbol.for("react.fragment"), $m = /* @__PURE__ */ Symbol.for("react.strict_mode"), Yd = /* @__PURE__ */ Symbol.for("react.profiler"), ep = /* @__PURE__ */ Symbol.for("react.consumer"), Xa = /* @__PURE__ */ Symbol.for("react.context"), tn = /* @__PURE__ */ Symbol.for("react.forward_ref"), Zd = /* @__PURE__ */ Symbol.for("react.suspense"), Qd = /* @__PURE__ */ Symbol.for("react.suspense_list"), ln = /* @__PURE__ */ Symbol.for("react.memo"), Dt = /* @__PURE__ */ Symbol.for("react.lazy"), Kd = /* @__PURE__ */ Symbol.for("react.activity"), lC = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), uC = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Jd = /* @__PURE__ */ Symbol.for("react.view_transition"), oC = /* @__PURE__ */ Symbol.for("react.recoverable"), ic = Symbol.iterator;
    function Vu(e) {
      return e === null || typeof e != "object" ? null : (e = ic && e[ic] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var fC = /* @__PURE__ */ Symbol.for("react.client.reference");
    function Wd(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.$$typeof === fC ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Xl:
          return "Fragment";
        case Yd:
          return "Profiler";
        case $m:
          return "StrictMode";
        case Zd:
          return "Suspense";
        case Qd:
          return "SuspenseList";
        case Kd:
          return "Activity";
        case Jd:
          return "ViewTransition";
      }
      if (typeof e == "object") switch (e.$$typeof) {
        case Ku:
          return "Portal";
        case Xa:
          return e.displayName || "Context";
        case ep:
          return (e._context.displayName || "Context") + ".Consumer";
        case tn:
          var a = e.render;
          return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ln:
          return a = e.displayName || null, a !== null ? a : Wd(e.type) || "Memo";
        case Dt:
          a = e._payload, e = e._init;
          try {
            return Wd(e(a));
          } catch {
          }
      }
      return null;
    }
    var Ju = Array.isArray, B = jm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = Wg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ml = { pending: false, data: null, method: null, action: null }, $d = [], jl = -1;
    function Wa(e) {
      return { current: e };
    }
    function Be(e) {
      0 > jl || (e.current = $d[jl], $d[jl] = null, jl--);
    }
    function oe(e, a) {
      jl++, $d[jl] = e.current, e.current = a;
    }
    var Qa = Wa(null), Lo = Wa(null), Pt = Wa(null), Yf = Wa(null);
    function Zf(e, a) {
      switch (oe(Pt, a), oe(Lo, e), oe(Qa, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Am(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI) a = Am(a), e = yh(a, e);
          else switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
      }
      Be(Qa), oe(Qa, e);
    }
    function cu() {
      Be(Qa), Be(Lo), Be(Pt);
    }
    function es(e) {
      var a = e.memoizedState;
      a !== null && (yu._currentValue = a.memoizedState, oe(Yf, e)), a = Qa.current;
      var t = yh(a, e.type);
      a !== t && (oe(Lo, e), oe(Qa, t));
    }
    function Qf(e) {
      Lo.current === e && (Be(Qa), Be(Lo)), Yf.current === e && (Be(Yf), yu._currentValue = ml);
    }
    var pd, cc;
    function Mt(e) {
      if (pd === void 0) try {
        throw Error();
      } catch (t) {
        var a = t.stack.trim().match(/\n( *(at )?)/);
        pd = a && a[1] || "", cc = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
      return `
` + pd + e + cc;
    }
    var Ld = false;
    function hd(e, a) {
      if (!e || Ld) return "";
      Ld = true;
      var t = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = { DetermineComponentFrameRoot: function() {
          try {
            if (a) {
              var L = function() {
                throw Error();
              };
              if (Object.defineProperty(L.prototype, "props", { set: function() {
                throw Error();
              } }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(L, []);
                } catch (g) {
                  var n = g;
                }
                Reflect.construct(e, [], L);
              } else {
                try {
                  L.call();
                } catch (g) {
                  n = g;
                }
                L = false;
                try {
                  var p = Object.getOwnPropertyDescriptor(e.prototype, "props");
                  Object.defineProperty(e.prototype, "props", { configurable: true, set: function() {
                    throw Error();
                  } }), L = true, new e();
                } finally {
                  L && (p !== void 0 ? Object.defineProperty(e.prototype, "props", p) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (g) {
                n = g;
              }
              (L = e()) && typeof L.catch == "function" && L.catch(function() {
              });
            }
          } catch (g) {
            if (g && n && typeof g.stack == "string") return [g.stack, n.stack];
          }
          return [null, null];
        } };
        l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var u = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
        u && u.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
        var o = l.DetermineComponentFrameRoot(), f = o[0], r = o[1];
        if (f && r) {
          var d = f.split(`
`), s = r.split(`
`);
          for (u = l = 0; l < d.length && !d[l].includes("DetermineComponentFrameRoot"); ) l++;
          for (; u < s.length && !s[u].includes("DetermineComponentFrameRoot"); ) u++;
          if (l === d.length || u === s.length) for (l = d.length - 1, u = s.length - 1; 1 <= l && 0 <= u && d[l] !== s[u]; ) u--;
          for (; 1 <= l && 0 <= u; l--, u--) if (d[l] !== s[u]) {
            if (l !== 1 || u !== 1) do
              if (l--, u--, 0 > u || d[l] !== s[u]) {
                var c = `
` + d[l].replace(" at new ", " at ");
                return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)), c;
              }
            while (1 <= l && 0 <= u);
            break;
          }
        }
      } finally {
        Ld = false, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Mt(t) : "";
    }
    function rC(e, a) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Mt(e.type);
        case 16:
          return Mt("Lazy");
        case 13:
          return e.child !== a && a !== null ? Mt("Suspense Fallback") : Mt("Suspense");
        case 19:
          return Mt("SuspenseList");
        case 0:
        case 15:
          return hd(e.type, false);
        case 11:
          return hd(e.type.render, false);
        case 1:
          return hd(e.type, true);
        case 31:
          return Mt("Activity");
        case 30:
          return Mt("ViewTransition");
        default:
          return "";
      }
    }
    function mc(e) {
      try {
        var a = "", t = null;
        do
          a += rC(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var as = Object.prototype.hasOwnProperty, un = Se.unstable_scheduleCallback, xd = Se.unstable_cancelCallback, dC = Se.unstable_shouldYield, sC = Se.unstable_requestPaint, oa = Se.unstable_now, nC = Se.unstable_getCurrentPriorityLevel, ap = Se.unstable_ImmediatePriority, tp = Se.unstable_UserBlockingPriority, Kf = Se.unstable_NormalPriority, iC = Se.unstable_LowPriority, lp = Se.unstable_IdlePriority, cC = Se.log, mC = Se.unstable_setDisableYieldValue, Bo = null, fa = null;
    function Et(e) {
      if (typeof cC == "function" && mC(e), fa && typeof fa.setStrictMode == "function") try {
        fa.setStrictMode(Bo, e);
      } catch {
      }
    }
    var ra = Math.clz32 ? Math.clz32 : hC, pC = Math.log, LC = Math.LN2;
    function hC(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (pC(e) / LC | 0) | 0;
    }
    var rf = 256, df = 262144, sf = 4194304;
    function dl(e) {
      var a = e & 42;
      if (a !== 0) return a;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & -e;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function yr(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var u = 0, o = e.suspendedLanes, f = e.pingedLanes;
      e = e.warmLanes;
      var r = l & 134217727;
      return r !== 0 ? (l = r & ~o, l !== 0 ? u = dl(l) : (f &= r, f !== 0 ? u = dl(f) : t || (t = r & ~e, t !== 0 && (u = dl(t))))) : (r = l & ~o, r !== 0 ? u = dl(r) : f !== 0 ? u = dl(f) : t || (t = l & ~e, t !== 0 && (u = dl(t)))), u === 0 ? 0 : a !== 0 && a !== u && (a & o) === 0 && (o = u & -u, t = a & -a, o >= t || o === 32 && (t & 4194048) !== 0) ? a : u;
    }
    function Eo(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function up(e, a) {
      (a & 8) !== 0 && (a |= a & 32);
      var t = e.entangledLanes;
      if (t !== 0) for (e = e.entanglements, t &= a; 0 < t; ) {
        var l = 31 - ra(t), u = 1 << l;
        a |= e[l], t &= ~u;
      }
      return a;
    }
    function xC(e, a) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return a + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return a + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function op() {
      var e = sf;
      return sf <<= 1, (sf & 62914560) === 0 && (sf = 4194304), e;
    }
    function gd(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function Oo(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function gC(e, a, t, l, u, o) {
      var f = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var r = e.entanglements, d = e.expirationTimes, s = e.hiddenUpdates;
      for (t = f & ~t; 0 < t; ) {
        var c = 31 - ra(t), L = 1 << c;
        r[c] = 0, d[c] = -1;
        var n = s[c];
        if (n !== null) for (s[c] = null, c = 0; c < n.length; c++) {
          var p = n[c];
          p !== null && (p.lane &= -536870913);
        }
        t &= ~L;
      }
      l !== 0 && fp(e, l, 0), o !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(f & ~a));
    }
    function fp(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - ra(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function rp(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - ra(t), u = 1 << l;
        u & a | e[l] & a && (e[l] |= a), t &= ~u;
      }
    }
    function dp(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : on(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function on(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function fn(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function sp() {
      var e = X.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Vh(e.type));
    }
    function pc(e, a) {
      var t = X.p;
      try {
        return X.p = e, a();
      } finally {
        X.p = t;
      }
    }
    var xt = Math.random().toString(36).slice(2), De = "__reactFiber$" + xt, $e = "__reactProps$" + xt, Au = "__reactContainer$" + xt, Lc = "__reactEvents$" + xt, CC = "__reactListeners$" + xt, SC = "__reactHandles$" + xt, hc = "__reactResources$" + xt, qo = "__reactMarker$" + xt, Jf = "__reactLoad$" + xt;
    function vr(e) {
      delete e[De], delete e[$e], delete e[CC], delete e[SC];
    }
    function il(e) {
      var a;
      if (a = e[De]) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Au] || t[De]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null) for (e = Em(e); e !== null; ) {
            if (t = e[De]) return t;
            e = Em(e);
          }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Tu(e) {
      if (e = e[De] || e[Au]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3) return e;
      }
      return null;
    }
    function Wu(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(C(33));
    }
    function tu(e) {
      var a = e[hc];
      return a || (a = e[hc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function we(e) {
      e[qo] = true;
    }
    function np(e) {
      e[Jf] = void 0;
    }
    var ip = /* @__PURE__ */ new Set(), cp = {};
    function wl(e, a) {
      mu(e, a), mu(e + "Capture", a);
    }
    function mu(e, a) {
      for (cp[e] = a, e = 0; e < a.length; e++) ip.add(a[e]);
    }
    var IC = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), xc = {}, gc = {};
    function yC(e) {
      return as.call(gc, e) ? true : as.call(xc, e) ? false : IC.test(e) ? gc[e] = true : (xc[e] = true, false);
    }
    var G = false;
    function Cc() {
      var e = G;
      return G = false, e;
    }
    function Mf(e, a, t) {
      if (yC(a)) if (t === null) e.removeAttribute(a);
      else {
        switch (typeof t) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(a);
            return;
          case "boolean":
            var l = a.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(a);
              return;
            }
        }
        e.setAttribute(a, t);
      }
    }
    function nf(e, a, t) {
      if (t === null) e.removeAttribute(a);
      else {
        switch (typeof t) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        e.setAttribute(a, t);
      }
    }
    function ot(e, a, t, l) {
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        e.setAttributeNS(a, t, l);
      }
    }
    function aa(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function mp(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function vC(e, a, t) {
      var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, a);
      if (!e.hasOwnProperty(a) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
        var u = l.get, o = l.set;
        return Object.defineProperty(e, a, { configurable: true, get: function() {
          return u.call(this);
        }, set: function(f) {
          t = "" + f, o.call(this, f);
        } }), Object.defineProperty(e, a, { enumerable: l.enumerable }), { getValue: function() {
          return t;
        }, setValue: function(f) {
          t = "" + f;
        }, stopTracking: function() {
          e._valueTracker = null, delete e[a];
        } };
      }
    }
    function ts(e) {
      if (!e._valueTracker) {
        var a = mp(e) ? "checked" : "value";
        e._valueTracker = vC(e, a, "" + e[a]);
      }
    }
    function pp(e) {
      if (!e) return false;
      var a = e._valueTracker;
      if (!a) return true;
      var t = a.getValue(), l = "";
      return e && (l = mp(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), true) : false;
    }
    var bC = /[\n"\\]/g;
    function Ca(e) {
      return e.replace(bC, function(a) {
        return "\\" + a.charCodeAt(0).toString(16) + " ";
      });
    }
    function ls(e, a, t, l, u, o, f, r) {
      e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), a != null ? f === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + aa(a)) : e.value !== "" + aa(a) && (e.value = "" + aa(a)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), a != null ? f === "number" && e.value == a ? Cd(e, aa(e.value)) : Cd(e, aa(a)) : t != null ? Cd(e, aa(t)) : l != null && e.removeAttribute("value"), u == null && o != null && (e.defaultChecked = !!o), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + aa(r) : e.removeAttribute("name");
    }
    function Lp(e, a, t, l, u, o, f, r) {
      if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), a != null || t != null) {
        if (!(o !== "submit" && o !== "reset" || a != null)) {
          ts(e);
          return;
        }
        t = t != null ? "" + aa(t) : "", a = a != null ? "" + aa(a) : t, r || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? u, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = r ? e.checked : !!l, e.defaultChecked = !!l, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), ts(e);
    }
    function Cd(e, a) {
      e.defaultValue !== "" + a && (e.defaultValue = "" + a);
    }
    function lu(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var u = 0; u < t.length; u++) a["$" + t[u]] = true;
        for (t = 0; t < e.length; t++) u = a.hasOwnProperty("$" + e[t].value), e[t].selected !== u && (e[t].selected = u), u && l && (e[t].defaultSelected = true);
      } else {
        for (t = "" + aa(t), a = null, u = 0; u < e.length; u++) {
          if (e[u].value === t) {
            e[u].selected = true, l && (e[u].defaultSelected = true);
            return;
          }
          a !== null || e[u].disabled || (a = e[u]);
        }
        a !== null && (a.selected = true);
      }
    }
    function hp(e, a, t) {
      if (a != null && (a = "" + aa(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + aa(t) : "";
    }
    function xp(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(C(92));
          if (Ju(l)) {
            if (1 < l.length) throw Error(C(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = aa(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), ts(e);
    }
    function pu(e, a) {
      if (a) {
        var t = e.firstChild;
        if (t && t === e.lastChild && t.nodeType === 3) {
          t.nodeValue = a;
          return;
        }
      }
      e.textContent = a;
    }
    var AC = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function Sc(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || AC.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function gp(e, a, t) {
      if (a != null && typeof a != "object") throw Error(C(62));
      if (e = e.style, t != null) {
        for (var l in t) !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", G = true);
        for (var u in a) l = a[u], a.hasOwnProperty(u) && t[u] !== l && (Sc(e, u, l), G = true);
      } else for (var o in a) a.hasOwnProperty(o) && Sc(e, o, a[o]);
    }
    function rn(e) {
      if (e.indexOf("-") === -1) return false;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    var TC = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), wC = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Rf(e) {
      return wC.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function ja() {
    }
    var us = null;
    function dn(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var Yl = null, uu = null;
    function Ic(e) {
      var a = Tu(e);
      if (a && (e = a.stateNode)) {
        var t = e[$e] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (ls(e, t.value, t.defaultValue, t.defaultValue, t.checked, t.defaultChecked, t.type, t.name), a = t.name, t.type === "radio" && a != null) {
              for (t = e; t.parentNode; ) t = t.parentNode;
              for (t = t.querySelectorAll('input[name="' + Ca("" + a) + '"][type="radio"]'), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var u = l[$e] || null;
                  if (!u) throw Error(C(90));
                  ls(l, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name);
                }
              }
              for (a = 0; a < t.length; a++) l = t[a], l.form === e.form && pp(l);
            }
            break e;
          case "textarea":
            hp(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && lu(e, !!t.multiple, a, false);
        }
      }
    }
    var Sd = false;
    function Cp(e, a, t) {
      if (Sd) return e(a, t);
      Sd = true;
      try {
        var l = e(a);
        return l;
      } finally {
        if (Sd = false, (Yl !== null || uu !== null) && (Ur(), Yl && (a = Yl, e = uu, uu = Yl = null, Ic(a), e))) for (a = 0; a < e.length; a++) Ic(e[a]);
      }
    }
    function ho(e, a) {
      var t = e.stateNode;
      if (t === null) return null;
      var l = t[$e] || null;
      if (l === null) return null;
      t = l[a];
      e: switch (a) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
          break e;
        default:
          e = false;
      }
      if (e) return null;
      if (t && typeof t != "function") throw Error(C(231, a, typeof t));
      return t;
    }
    var it = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), os = false;
    if (it) try {
      Hl = {}, Object.defineProperty(Hl, "passive", { get: function() {
        os = true;
      } }), window.addEventListener("test", Hl, Hl), window.removeEventListener("test", Hl, Hl);
    } catch {
      os = false;
    }
    var Hl, Ot = null, sn = null, Df = null;
    function Sp() {
      if (Df) return Df;
      var e, a = sn, t = a.length, l, u = "value" in Ot ? Ot.value : Ot.textContent, o = u.length;
      for (e = 0; e < t && a[e] === u[e]; e++) ;
      var f = t - e;
      for (l = 1; l <= f && a[t - l] === u[o - l]; l++) ;
      return Df = u.slice(e, 1 < l ? 1 - l : void 0);
    }
    function kf(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function cf() {
      return true;
    }
    function yc() {
      return false;
    }
    function je(e) {
      function a(t, l, u, o, f) {
        this._reactName = t, this._targetInst = u, this.type = l, this.nativeEvent = o, this.target = f, this.currentTarget = null;
        for (var r in e) e.hasOwnProperty(r) && (t = e[r], this[r] = t ? t(o) : o[r]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === false) ? cf : yc, this.isPropagationStopped = yc, this;
      }
      return ee(a.prototype, { preventDefault: function() {
        this.defaultPrevented = true;
        var t = this.nativeEvent;
        t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = false), this.isDefaultPrevented = cf);
      }, stopPropagation: function() {
        var t = this.nativeEvent;
        t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = true), this.isPropagationStopped = cf);
      }, persist: function() {
      }, isPersistent: cf }), a;
    }
    var el = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
      return e.timeStamp || Date.now();
    }, defaultPrevented: 0, isTrusted: 0 }, br = je(el), zo = ee({}, el, { view: 0, detail: 0 }), MC = je(zo), Id, yd, Xu, Ar = ee({}, zo, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: nn, button: 0, buttons: 0, relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    }, movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Xu && (Xu && e.type === "mousemove" ? (Id = e.screenX - Xu.screenX, yd = e.screenY - Xu.screenY) : yd = Id = 0, Xu = e), Id);
    }, movementY: function(e) {
      return "movementY" in e ? e.movementY : yd;
    } }), vc = je(Ar), RC = ee({}, Ar, { dataTransfer: 0 }), DC = je(RC), kC = ee({}, zo, { relatedTarget: 0 }), vd = je(kC), BC = ee({}, el, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), EC = je(BC), OC = ee({}, el, { clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    } }), qC = je(OC), zC = ee({}, el, { data: 0 }), bc = je(zC), UC = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, HC = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, PC = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
    function NC(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = PC[e]) ? !!a[e] : false;
    }
    function nn() {
      return NC;
    }
    var _C = ee({}, zo, { key: function(e) {
      if (e.key) {
        var a = UC[e.key] || e.key;
        if (a !== "Unidentified") return a;
      }
      return e.type === "keypress" ? (e = kf(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? HC[e.keyCode] || "Unidentified" : "";
    }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: nn, charCode: function(e) {
      return e.type === "keypress" ? kf(e) : 0;
    }, keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }, which: function(e) {
      return e.type === "keypress" ? kf(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    } }), FC = je(_C), GC = ee({}, Ar, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ac = je(GC), VC = ee({}, el, { submitter: 0 }), XC = je(VC), jC = ee({}, zo, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: nn }), YC = je(jC), ZC = ee({}, el, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), QC = je(ZC), KC = ee({}, Ar, { deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    }, deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    }, deltaZ: 0, deltaMode: 0 }), JC = je(KC), WC = ee({}, el, { newState: 0, oldState: 0, source: 0 }), $C = je(WC), eS = [9, 13, 27, 32], cn = it && "CompositionEvent" in window, ao = null;
    it && "documentMode" in document && (ao = document.documentMode);
    var aS = it && "TextEvent" in window && !ao, Ip = it && (!cn || ao && 8 < ao && 11 >= ao), Tc = " ", wc = false;
    function yp(e, a) {
      switch (e) {
        case "keyup":
          return eS.indexOf(a.keyCode) !== -1;
        case "keydown":
          return a.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function vp(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var Zl = false;
    function tS(e, a) {
      switch (e) {
        case "compositionend":
          return vp(a);
        case "keypress":
          return a.which !== 32 ? null : (wc = true, Tc);
        case "textInput":
          return e = a.data, e === Tc && wc ? null : e;
        default:
          return null;
      }
    }
    function lS(e, a) {
      if (Zl) return e === "compositionend" || !cn && yp(e, a) ? (e = Sp(), Df = sn = Ot = null, Zl = false, e) : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!(a.ctrlKey || a.altKey || a.metaKey) || a.ctrlKey && a.altKey) {
            if (a.char && 1 < a.char.length) return a.char;
            if (a.which) return String.fromCharCode(a.which);
          }
          return null;
        case "compositionend":
          return Ip && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var uS = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
    function Mc(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!uS[e.type] : a === "textarea";
    }
    function bp(e, a, t, l) {
      Yl ? uu ? uu.push(l) : uu = [l] : Yl = l, a = Cr(a, "onChange"), 0 < a.length && (t = new br("onChange", "change", null, t, l), e.push({ event: t, listeners: a }));
    }
    var to = null, xo = null;
    function oS(e) {
      Ch(e, 0);
    }
    function Tr(e) {
      var a = Wu(e);
      if (pp(a)) return e;
    }
    function Rc(e, a) {
      if (e === "change") return a;
    }
    var Ap = false;
    it && (it ? (pf = "oninput" in document, pf || (bd = document.createElement("div"), bd.setAttribute("oninput", "return;"), pf = typeof bd.oninput == "function"), mf = pf) : mf = false, Ap = mf && (!document.documentMode || 9 < document.documentMode));
    var mf, pf, bd;
    function Dc() {
      to && (to.detachEvent("onpropertychange", Tp), xo = to = null);
    }
    function Tp(e) {
      if (e.propertyName === "value" && Tr(xo)) {
        var a = [];
        bp(a, xo, e, dn(e)), Cp(oS, a);
      }
    }
    function fS(e, a, t) {
      e === "focusin" ? (Dc(), to = a, xo = t, to.attachEvent("onpropertychange", Tp)) : e === "focusout" && Dc();
    }
    function rS(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown") return Tr(xo);
    }
    function dS(e, a) {
      if (e === "click") return Tr(a);
    }
    function sS(e, a) {
      if (e === "input" || e === "change") return Tr(a);
    }
    function nS(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var sa = typeof Object.is == "function" ? Object.is : nS;
    function go(e, a) {
      if (sa(e, a)) return true;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null) return false;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return false;
      for (l = 0; l < t.length; l++) {
        var u = t[l];
        if (!as.call(a, u) || !sa(e[u], a[u])) return false;
      }
      return true;
    }
    function fs(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function kc(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Bc(e, a) {
      var t = kc(e);
      e = 0;
      for (var l; t; ) {
        if (t.nodeType === 3) {
          if (l = e + t.textContent.length, e <= a && l >= a) return { node: t, offset: a - e };
          e = l;
        }
        e: {
          for (; t; ) {
            if (t.nextSibling) {
              t = t.nextSibling;
              break e;
            }
            t = t.parentNode;
          }
          t = void 0;
        }
        t = kc(t);
      }
    }
    function wp(e, a) {
      return e && a ? e === a ? true : e && e.nodeType === 3 ? false : a && a.nodeType === 3 ? wp(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : false : false;
    }
    function Mp(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var a = fs(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = false;
        }
        if (t) e = a.contentWindow;
        else break;
        a = fs(e.document);
      }
      return a;
    }
    function mn(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var iS = it && "documentMode" in document && 11 >= document.documentMode, Ql = null, rs = null, lo = null, ds = false;
    function Ec(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      ds || Ql == null || Ql !== fs(l) || (l = Ql, "selectionStart" in l && mn(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), lo && go(lo, l) || (lo = l, l = Cr(rs, "onSelect"), 0 < l.length && (a = new br("onSelect", "select", null, a, t), e.push({ event: a, listeners: l }), a.target = Ql)));
    }
    function fl(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var Kl = { animationend: fl("Animation", "AnimationEnd"), animationiteration: fl("Animation", "AnimationIteration"), animationstart: fl("Animation", "AnimationStart"), transitionrun: fl("Transition", "TransitionRun"), transitionstart: fl("Transition", "TransitionStart"), transitioncancel: fl("Transition", "TransitionCancel"), transitionend: fl("Transition", "TransitionEnd") }, Ad = {}, Rp = {};
    it && (Rp = document.createElement("div").style, "AnimationEvent" in window || (delete Kl.animationend.animation, delete Kl.animationiteration.animation, delete Kl.animationstart.animation), "TransitionEvent" in window || delete Kl.transitionend.transition);
    function Ml(e) {
      if (Ad[e]) return Ad[e];
      if (!Kl[e]) return e;
      var a = Kl[e], t;
      for (t in a) if (a.hasOwnProperty(t) && t in Rp) return Ad[e] = a[t];
      return e;
    }
    var Dp = Ml("animationend"), kp = Ml("animationiteration"), Bp = Ml("animationstart"), cS = Ml("transitionrun"), mS = Ml("transitionstart"), pS = Ml("transitioncancel"), Ep = Ml("transitionend"), Op = /* @__PURE__ */ new Map(), ss = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    ss.push("scrollEnd");
    function Oa(e, a) {
      Op.set(e, a), wl(a, [e]);
    }
    var LS = 0;
    function ct(e, a) {
      if (e.name != null && e.name !== "auto") return e.name;
      if (a.autoName !== null) return a.autoName;
      e = Ea.identifierPrefix;
      var t = LS++;
      return e = "_" + e + "t_" + t.toString(32) + "_", a.autoName = e;
    }
    function Oc(e) {
      if (e == null || typeof e == "string") return e;
      var a = null, t = iu;
      if (t !== null) for (var l = 0; l < t.length; l++) {
        var u = e[t[l]];
        if (u != null) {
          if (u === "none") return "none";
          a = a == null ? u : a + (" " + u);
        }
      }
      return a ?? e.default;
    }
    function gt(e, a) {
      return e = Oc(e), a = Oc(a), a == null ? e === "auto" ? null : e : a === "auto" ? null : a;
    }
    var Wf = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var a = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e), error: e });
        if (!window.dispatchEvent(a)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    }, ha = [], Jl = 0, pn = 0;
    function wr() {
      for (var e = Jl, a = pn = Jl = 0; a < e; ) {
        var t = ha[a];
        ha[a++] = null;
        var l = ha[a];
        ha[a++] = null;
        var u = ha[a];
        ha[a++] = null;
        var o = ha[a];
        if (ha[a++] = null, l !== null && u !== null) {
          var f = l.pending;
          f === null ? u.next = u : (u.next = f.next, f.next = u), l.pending = u;
        }
        o !== 0 && qp(t, u, o);
      }
    }
    function Mr(e, a, t, l) {
      ha[Jl++] = e, ha[Jl++] = a, ha[Jl++] = t, ha[Jl++] = l, pn |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function Ln(e, a, t, l) {
      return Mr(e, a, t, l), $f(e);
    }
    function Rl(e, a) {
      return Mr(e, null, null, a), $f(e);
    }
    function qp(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var u = false, o = e.return; o !== null; ) o.childLanes |= t, l = o.alternate, l !== null && (l.childLanes |= t), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (u = true)), e = o, o = o.return;
      return e.tag === 3 ? (o = e.stateNode, u && a !== null && (u = 31 - ra(t), e = o.hiddenUpdates, l = e[u], l === null ? e[u] = [a] : l.push(a), a.lane = t | 536870912), o) : null;
    }
    function $f(e) {
      if (50 < po) throw po = 0, _f = null, Error(C(185));
      for (var a = e.return; a !== null; ) e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Wl = {};
    function hS(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Ke(e, a, t, l) {
      return new hS(e, a, t, l);
    }
    function hn(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function st(e, a) {
      var t = e.alternate;
      return t === null ? (t = Ke(e.tag, a, e.key, e.mode), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 1206910976, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
    }
    function zp(e, a) {
      e.flags &= 1206910978;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }), e;
    }
    function Bf(e, a, t, l, u, o) {
      var f = 0;
      if (l = e, typeof l == "function") hn(l) && (f = 1);
      else if (typeof l == "string") f = FI(e, t, Qa.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else e: switch (l) {
        case Kd:
          return e = Ke(31, t, a, u), e.elementType = Kd, e.lanes = o, e;
        case Xl:
          return pl(t.children, u, o, a);
        case $m:
          f = 8, u |= 24;
          break;
        case Yd:
          return e = Ke(12, t, a, u | 2), e.elementType = Yd, e.lanes = o, e;
        case Zd:
          return e = Ke(13, t, a, u), e.elementType = Zd, e.lanes = o, e;
        case Qd:
          return e = Ke(19, t, a, u), e.elementType = Qd, e.lanes = o, e;
        case lC:
        case Jd:
          return e = u | 32, e = Ke(30, t, a, e), e.elementType = Jd, e.lanes = o, e.stateNode = { autoName: null, paired: null, clones: null, ref: null }, e;
        default:
          if (typeof l == "object" && l !== null) switch (l.$$typeof) {
            case Xa:
              f = 10;
              break e;
            case ep:
              f = 9;
              break e;
            case tn:
              f = 11;
              break e;
            case ln:
              f = 14;
              break e;
            case Dt:
              f = 16, l = null;
              break e;
          }
          f = 29, t = Error(C(130, e === null ? "null" : typeof e, "")), l = null;
      }
      return a = Ke(f, t, a, u), a.elementType = e, a.type = l, a.lanes = o, a;
    }
    function pl(e, a, t, l) {
      return e = Ke(7, e, l, a), e.lanes = t, e;
    }
    function Td(e, a, t) {
      return e = Ke(6, e, null, a), e.lanes = t, e;
    }
    function Up(e) {
      var a = Ke(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function wd(e, a, t) {
      return a = Ke(4, e.children !== null ? e.children : [], e.key, a), a.lanes = t, a.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, a;
    }
    var qc = /* @__PURE__ */ new WeakMap();
    function Sa(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = qc.get(e);
        return t !== void 0 ? t : (a = { value: e, source: a, stack: mc(a) }, qc.set(e, a), a);
      }
      return { value: e, source: a, stack: mc(a) };
    }
    var $l = [], eu = 0, er = null, Co = 0, xa = [], ga = 0, Qt = null, Ya = 1, Za = "";
    function rt(e, a) {
      $l[eu++] = Co, $l[eu++] = er, er = e, Co = a;
    }
    function Hp(e, a, t) {
      xa[ga++] = Ya, xa[ga++] = Za, xa[ga++] = Qt, Qt = e;
      var l = Ya;
      e = Za;
      var u = 32 - ra(l) - 1;
      l &= ~(1 << u), t += 1;
      var o = 32 - ra(a) + u;
      if (30 < o) {
        var f = u - u % 5;
        o = (l & (1 << f) - 1).toString(32), l >>= f, u -= f, Ya = 1 << 32 - ra(a) + u | t << u | l, Za = o + e;
      } else Ya = 1 << o | t << u | l, Za = e;
    }
    function Rr(e) {
      e.return !== null && (rt(e, 1), Hp(e, 1, 0));
    }
    function xn(e) {
      for (; e === er; ) er = $l[--eu], $l[eu] = null, Co = $l[--eu], $l[eu] = null;
      for (; e === Qt; ) Qt = xa[--ga], xa[ga] = null, Za = xa[--ga], xa[ga] = null, Ya = xa[--ga], xa[ga] = null;
    }
    function Pp(e, a) {
      xa[ga++] = Ya, xa[ga++] = Za, xa[ga++] = Qt, Ya = a.id, Za = a.overflow, Qt = e;
    }
    var Me = null, ue = null, H = false, Nt = null, Ia = false, ns = Error(C(519));
    function Kt(e) {
      var a = Error(C(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw So(Sa(a, e)), ns;
    }
    function zc(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[De] = e, a[$e] = l, t) {
        case "dialog":
          P("cancel", a), P("close", a);
          break;
        case "iframe":
        case "object":
        case "embed":
          P("load", a);
          break;
        case "video":
        case "audio":
          for (t = 0; t < bo.length; t++) P(bo[t], a);
          break;
        case "source":
          P("error", a);
          break;
        case "img":
        case "image":
        case "link":
          P("error", a), P("load", a);
          break;
        case "details":
          P("toggle", a);
          break;
        case "input":
          P("invalid", a), Lp(a, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, true);
          break;
        case "select":
          P("invalid", a);
          break;
        case "textarea":
          P("invalid", a), xp(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === true || Ih(a.textContent, t) ? (l.popover != null && (P("beforetoggle", a), P("toggle", a)), l.onScroll != null && P("scroll", a), l.onScrollEnd != null && P("scrollend", a), l.onClick != null && (a.onclick = ja), a = true) : a = false, a || Kt(e, true);
    }
    function ar(e) {
      for (Me = e.return; Me; ) switch (Me.tag) {
        case 5:
        case 31:
        case 13:
          Ia = false;
          return;
        case 27:
        case 3:
          Ia = true;
          return;
        default:
          Me = Me.return;
      }
    }
    function Pl(e) {
      if (e !== Me) return false;
      if (!H) return ar(e), H = true, false;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Zs(e.type, e.memoizedProps)), t = !t), t && ue && Kt(e), ar(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(317));
        ue = Bm(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(317));
        ue = Bm(e);
      } else a === 27 ? (a = ue, al(e.type) ? (e = Ws, Ws = null, ue = e) : ue = a) : ue = Me ? ya(e.stateNode.nextSibling) : null;
      return true;
    }
    function gl() {
      ue = Me = null, H = false;
    }
    function Md() {
      var e = Nt;
      return e !== null && (Ze === null ? Ze = e : Ze.push.apply(Ze, e), Nt = null), e;
    }
    function So(e) {
      Nt === null ? Nt = [e] : Nt.push(e);
    }
    var is = Wa(null), Dl = null, dt = null;
    function qt(e, a, t) {
      oe(is, a._currentValue), a._currentValue = t;
    }
    function nt(e) {
      e._currentValue = is.current, Be(is);
    }
    function Ef(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function cs(e, a, t, l) {
      var u = e.child;
      for (u !== null && (u.return = e); u !== null; ) {
        var o = u.dependencies;
        if (o !== null) {
          var f = u.child;
          o = o.firstContext;
          e: for (; o !== null; ) {
            var r = o;
            o = u;
            for (var d = 0; d < a.length; d++) if (r.context === a[d]) {
              o.lanes |= t, r = o.alternate, r !== null && (r.lanes |= t), Ef(o.return, t, e), l || (f = null);
              break e;
            }
            o = r.next;
          }
        } else if (u.tag === 18) {
          if (f = u.return, f === null) throw Error(C(341));
          f.lanes |= t, o = f.alternate, o !== null && (o.lanes |= t), Ef(f, t, e), f = null;
        } else u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), Ef(u.return, t, e), f = u.child, f = f !== null ? f.sibling : null) : f = u.child;
        if (f !== null) f.return = u;
        else for (f = u; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (u = f.sibling, u !== null) {
            u.return = f.return, f = u;
            break;
          }
          f = f.return;
        }
        u = f;
      }
    }
    function Cl(e, a, t, l) {
      e = null;
      for (var u = a, o = false; u !== null; ) {
        if (!o) {
          if ((u.flags & 524288) !== 0) o = true;
          else if ((u.flags & 262144) !== 0) break;
        }
        if (u.tag === 10) {
          var f = u.alternate;
          if (f === null) throw Error(C(387));
          if (f = f.memoizedProps, f !== null) {
            var r = u.type;
            sa(u.pendingProps.value, f.value) || (e !== null ? e.push(r) : e = [r]);
          }
        } else if (u === Yf.current) {
          if (f = u.alternate, f === null) throw Error(C(387));
          f.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(yu) : e = [yu]);
        }
        u = u.return;
      }
      return e !== null && cs(a, e, t, l), a.flags |= 262144, e !== null;
    }
    function tr(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!sa(e.context._currentValue, e.memoizedValue)) return true;
        e = e.next;
      }
      return false;
    }
    function Sl(e) {
      Dl = e, dt = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function ke(e) {
      return Np(Dl, e);
    }
    function Lf(e, a) {
      return Dl === null && Sl(e), Np(e, a);
    }
    function Np(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, dt === null) {
        if (e === null) throw Error(C(308));
        dt = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else dt = dt.next = a;
      return t;
    }
    var xS = typeof AbortController < "u" ? AbortController : function() {
      var e = [], a = this.signal = { aborted: false, addEventListener: function(t, l) {
        e.push(l);
      } };
      this.abort = function() {
        a.aborted = true, e.forEach(function(t) {
          return t();
        });
      };
    }, gS = Se.unstable_scheduleCallback, CS = Se.unstable_NormalPriority, he = { $$typeof: Xa, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
    function gn() {
      return { controller: new xS(), data: /* @__PURE__ */ new Map(), refCount: 0 };
    }
    function Uo(e) {
      e.refCount--, e.refCount === 0 && gS(CS, function() {
        e.controller.abort();
      });
    }
    function Uc(e, a) {
      if ((e.pendingLanes & 4194048) !== 0) {
        var t = e.transitionTypes;
        for (t === null && (t = e.transitionTypes = []), e = 0; e < a.length; e++) {
          var l = a[e];
          t.indexOf(l) === -1 && t.push(l);
        }
      }
    }
    var $u = null;
    function SS(e) {
      var a = e.transitionTypes;
      return e.transitionTypes = null, a;
    }
    var uo = null, ms = 0, Il = 0, ou = null;
    function IS(e, a) {
      if (uo === null) {
        var t = uo = [];
        ms = 0, Il = jn(), ou = { status: "pending", value: void 0, then: function(l) {
          t.push(l);
        } };
      }
      return ms++, a.then(Hc, Hc), a;
    }
    function Hc() {
      if (--ms === 0 && ($u = null, uo !== null)) {
        ou !== null && (ou.status = "fulfilled");
        var e = uo;
        uo = null, Il = 0, ou = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function yS(e, a) {
      var t = [], l = { status: "pending", value: null, reason: null, then: function(u) {
        t.push(u);
      } };
      return e.then(function() {
        l.status = "fulfilled", l.value = a;
        for (var u = 0; u < t.length; u++) (0, t[u])(a);
      }, function(u) {
        for (l.status = "rejected", l.reason = u, u = 0; u < t.length; u++) (0, t[u])(void 0);
      }), l;
    }
    var Pc = B.S;
    B.S = function(e, a) {
      if (uh = oa(), typeof a == "object" && a !== null && typeof a.then == "function" && IS(e, a), $u !== null) for (var t = Cu; t !== null; ) Uc(t, $u), t = t.next;
      if (t = e.types, t !== null) {
        for (var l = Cu; l !== null; ) Uc(l, t), l = l.next;
        if (Il !== 0) {
          l = $u, l === null && (l = $u = []);
          for (var u = 0; u < t.length; u++) {
            var o = t[u];
            l.indexOf(o) === -1 && l.push(o);
          }
        }
      }
      Pc !== null && Pc(e, a);
    };
    var Ll = Wa(null);
    function Cn() {
      var e = Ll.current;
      return e !== null ? e : $.pooledCache;
    }
    function Of(e, a) {
      a === null ? oe(Ll, Ll.current) : oe(Ll, a.pool);
    }
    function _p() {
      var e = Cn();
      return e === null ? null : { parent: he._currentValue, pool: e };
    }
    var wu = Error(C(460)), Sn = Error(C(474)), Dr = Error(C(542)), lr = { then: function() {
    } };
    function Nc(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function Fp(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(ja, ja), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, Fc(e), e === void 0 && !("reason" in a) ? Error(C(600)) : e;
        default:
          if (typeof a.status == "string") a.then(ja, ja);
          else {
            if (e = $, e !== null && 100 < e.shellSuspendCounter) throw Error(C(482));
            e = a, e.status = "pending", e.then(function(l) {
              if (a.status === "pending") {
                var u = a;
                u.status = "fulfilled", u.value = l;
              }
            }, function(l) {
              if (a.status === "pending") {
                var u = a;
                u.status = "rejected", u.reason = l;
              }
            });
          }
          switch (a.status) {
            case "fulfilled":
              return a.value;
            case "rejected":
              throw e = a.reason, Fc(e), e;
          }
          throw hl = a, wu;
      }
    }
    function sl(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (hl = t, wu) : t;
      }
    }
    var hl = null;
    function _c() {
      if (hl === null) throw Error(C(459));
      var e = hl;
      return hl = null, e;
    }
    function Fc(e) {
      if (e === wu || e === Dr) throw Error(C(483));
    }
    var fu = null, Io = 0;
    function hf(e) {
      var a = Io;
      return Io += 1, fu === null && (fu = []), Fp(fu, e, a);
    }
    function wt(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function xf(e, a) {
      throw a.$$typeof === tC ? Error(C(525)) : (e = Object.prototype.toString.call(a), Error(C(31, e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e)));
    }
    function Gp(e) {
      function a(m, i) {
        if (e) {
          var h = m.deletions;
          h === null ? (m.deletions = [i], m.flags |= 16) : h.push(i);
        }
      }
      function t(m, i) {
        if (!e) return null;
        for (; i !== null; ) a(m, i), i = i.sibling;
        return null;
      }
      function l(m) {
        for (var i = /* @__PURE__ */ new Map(); m !== null; ) m.key === null ? i.set(m.index, m) : i.set(m.key, m), m = m.sibling;
        return i;
      }
      function u(m, i) {
        return m = st(m, i), m.index = 0, m.sibling = null, m;
      }
      function o(m, i, h) {
        return m.index = h, e ? (h = m.alternate, h !== null ? (h = h.index, h < i ? (m.flags |= 2, i) : h) : (m.flags |= 134217730, i)) : (m.flags |= 1048576, i);
      }
      function f(m) {
        return e && m.alternate === null && (m.flags |= 134217730), m;
      }
      function r(m, i, h, x) {
        return i === null || i.tag !== 6 ? (i = Td(h, m.mode, x), i.return = m, i) : (i = u(i, h), i.return = m, i);
      }
      function d(m, i, h, x) {
        var v = h.type;
        return v === Xl ? (m = c(m, i, h.props.children, x, h.key), wt(m, h), m) : i !== null && (i.elementType === v || typeof v == "object" && v !== null && v.$$typeof === Dt && sl(v) === i.type) ? (i = u(i, h.props), wt(i, h), i.return = m, i) : (i = Bf(h.type, h.key, h.props, null, m.mode, x), wt(i, h), i.return = m, i);
      }
      function s(m, i, h, x) {
        return i === null || i.tag !== 4 || i.stateNode.containerInfo !== h.containerInfo || i.stateNode.implementation !== h.implementation ? (i = wd(h, m.mode, x), i.return = m, i) : (i = u(i, h.children || []), i.return = m, i);
      }
      function c(m, i, h, x, v) {
        return i === null || i.tag !== 7 ? (i = pl(h, m.mode, x, v), i.return = m, i) : (i = u(i, h), i.return = m, i);
      }
      function L(m, i, h) {
        if (typeof i == "string" && i !== "" || typeof i == "number" || typeof i == "bigint") return i = Td("" + i, m.mode, h), i.return = m, i;
        if (typeof i == "object" && i !== null) {
          switch (i.$$typeof) {
            case ff:
              return h = Bf(i.type, i.key, i.props, null, m.mode, h), wt(h, i), h.return = m, h;
            case Ku:
              return i = wd(i, m.mode, h), i.return = m, i;
            case Dt:
              return i = sl(i), L(m, i, h);
          }
          if (Ju(i) || Vu(i)) return i = pl(i, m.mode, h, null), i.return = m, i;
          if (typeof i.then == "function") return L(m, hf(i), h);
          if (i.$$typeof === Xa) return L(m, Lf(m, i), h);
          xf(m, i);
        }
        return null;
      }
      function n(m, i, h, x) {
        var v = i !== null ? i.key : null;
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint") return v !== null ? null : r(m, i, "" + h, x);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case ff:
              return h.key === v ? d(m, i, h, x) : null;
            case Ku:
              return h.key === v ? s(m, i, h, x) : null;
            case Dt:
              return h = sl(h), n(m, i, h, x);
          }
          if (Ju(h) || Vu(h)) return v !== null ? null : c(m, i, h, x, null);
          if (typeof h.then == "function") return n(m, i, hf(h), x);
          if (h.$$typeof === Xa) return n(m, i, Lf(m, h), x);
          xf(m, h);
        }
        return null;
      }
      function p(m, i, h, x, v) {
        if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint") return m = m.get(h) || null, r(i, m, "" + x, v);
        if (typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case ff:
              return m = m.get(x.key === null ? h : x.key) || null, d(i, m, x, v);
            case Ku:
              return m = m.get(x.key === null ? h : x.key) || null, s(i, m, x, v);
            case Dt:
              return x = sl(x), p(m, i, h, x, v);
          }
          if (Ju(x) || Vu(x)) return m = m.get(h) || null, c(i, m, x, v, null);
          if (typeof x.then == "function") return p(m, i, h, hf(x), v);
          if (x.$$typeof === Xa) return p(m, i, h, Lf(i, x), v);
          xf(i, x);
        }
        return null;
      }
      function g(m, i, h, x) {
        for (var v = null, D = null, A = i, S = i = 0, z = null; A !== null && S < h.length; S++) {
          A.index > S ? (z = A, A = null) : z = A.sibling;
          var E = n(m, A, h[S], x);
          if (E === null) {
            A === null && (A = z);
            break;
          }
          e && A && E.alternate === null && a(m, A), i = o(E, i, S), D === null ? v = E : D.sibling = E, D = E, A = z;
        }
        if (S === h.length) return t(m, A), H && rt(m, S), v;
        if (A === null) {
          for (; S < h.length; S++) A = L(m, h[S], x), A !== null && (i = o(A, i, S), D === null ? v = A : D.sibling = A, D = A);
          return H && rt(m, S), v;
        }
        for (A = l(A); S < h.length; S++) z = p(A, m, S, h[S], x), z !== null && (e && (E = z.alternate, E !== null && A.delete(E.key === null ? S : E.key)), i = o(z, i, S), D === null ? v = z : D.sibling = z, D = z);
        return e && A.forEach(function(ne) {
          return a(m, ne);
        }), H && rt(m, S), v;
      }
      function y(m, i, h, x) {
        if (h == null) throw Error(C(151));
        for (var v = null, D = null, A = i, S = i = 0, z = null, E = h.next(); A !== null && !E.done; S++, E = h.next()) {
          A.index > S ? (z = A, A = null) : z = A.sibling;
          var ne = n(m, A, E.value, x);
          if (ne === null) {
            A === null && (A = z);
            break;
          }
          e && A && ne.alternate === null && a(m, A), i = o(ne, i, S), D === null ? v = ne : D.sibling = ne, D = ne, A = z;
        }
        if (E.done) return t(m, A), H && rt(m, S), v;
        if (A === null) {
          for (; !E.done; S++, E = h.next()) E = L(m, E.value, x), E !== null && (i = o(E, i, S), D === null ? v = E : D.sibling = E, D = E);
          return H && rt(m, S), v;
        }
        for (A = l(A); !E.done; S++, E = h.next()) E = p(A, m, S, E.value, x), E !== null && (e && (z = E.alternate, z !== null && A.delete(z.key === null ? S : z.key)), i = o(E, i, S), D === null ? v = E : D.sibling = E, D = E);
        return e && A.forEach(function(za) {
          return a(m, za);
        }), H && rt(m, S), v;
      }
      function b(m, i, h, x) {
        if (typeof h == "object" && h !== null && h.type === Xl && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case ff:
              e: {
                for (var v = h.key; i !== null; ) {
                  if (i.key === v) {
                    if (v = h.type, v === Xl) {
                      if (i.tag === 7) {
                        t(m, i.sibling), x = u(i, h.props.children), wt(x, h), x.return = m, m = x;
                        break e;
                      }
                    } else if (i.elementType === v || typeof v == "object" && v !== null && v.$$typeof === Dt && sl(v) === i.type) {
                      t(m, i.sibling), x = u(i, h.props), wt(x, h), x.return = m, m = x;
                      break e;
                    }
                    t(m, i);
                    break;
                  } else a(m, i);
                  i = i.sibling;
                }
                h.type === Xl ? (x = pl(h.props.children, m.mode, x, h.key), wt(x, h), x.return = m, m = x) : (x = Bf(h.type, h.key, h.props, null, m.mode, x), wt(x, h), x.return = m, m = x);
              }
              return f(m);
            case Ku:
              e: {
                for (v = h.key; i !== null; ) {
                  if (i.key === v) if (i.tag === 4 && i.stateNode.containerInfo === h.containerInfo && i.stateNode.implementation === h.implementation) {
                    t(m, i.sibling), x = u(i, h.children || []), x.return = m, m = x;
                    break e;
                  } else {
                    t(m, i);
                    break;
                  }
                  else a(m, i);
                  i = i.sibling;
                }
                x = wd(h, m.mode, x), x.return = m, m = x;
              }
              return f(m);
            case Dt:
              return h = sl(h), b(m, i, h, x);
          }
          if (Ju(h)) return g(m, i, h, x);
          if (Vu(h)) {
            if (v = Vu(h), typeof v != "function") throw Error(C(150));
            return h = v.call(h), y(m, i, h, x);
          }
          if (typeof h.then == "function") return b(m, i, hf(h), x);
          if (h.$$typeof === Xa) return b(m, i, Lf(m, h), x);
          xf(m, h);
        }
        return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, i !== null && i.tag === 6 ? (t(m, i.sibling), x = u(i, h), x.return = m, m = x) : (t(m, i), x = Td(h, m.mode, x), x.return = m, m = x), f(m)) : t(m, i);
      }
      return function(m, i, h, x) {
        try {
          Io = 0;
          var v = b(m, i, h, x);
          return fu = null, v;
        } catch (A) {
          if (A === wu || A === Dr) throw A;
          var D = Ke(29, A, null, m.mode);
          return D.lanes = x, D.return = m, D;
        }
      };
    }
    var yl = Gp(true), Vp = Gp(false), kt = false;
    function In(e) {
      e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
    }
    function ps(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, callbacks: null });
    }
    function _t(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function Ft(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (V & 2) !== 0) {
        var u = l.pending;
        return u === null ? a.next = a : (a.next = u.next, u.next = a), l.pending = a, a = $f(e), qp(e, null, t), a;
      }
      return Mr(e, l, a, t), $f(e);
    }
    function oo(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, rp(e, t);
      }
    }
    function Rd(e, a) {
      var t = e.updateQueue, l = e.alternate;
      if (l !== null && (l = l.updateQueue, t === l)) {
        var u = null, o = null;
        if (t = t.firstBaseUpdate, t !== null) {
          do {
            var f = { lane: t.lane, tag: t.tag, payload: t.payload, callback: null, next: null };
            o === null ? u = o = f : o = o.next = f, t = t.next;
          } while (t !== null);
          o === null ? u = o = a : o = o.next = a;
        } else u = o = a;
        t = { baseState: l.baseState, firstBaseUpdate: u, lastBaseUpdate: o, shared: l.shared, callbacks: l.callbacks }, e.updateQueue = t;
        return;
      }
      e = t.lastBaseUpdate, e === null ? t.firstBaseUpdate = a : e.next = a, t.lastBaseUpdate = a;
    }
    var Ls = false;
    function fo() {
      if (Ls) {
        var e = ou;
        if (e !== null) throw e;
      }
    }
    function ro(e, a, t, l) {
      Ls = false;
      var u = e.updateQueue;
      kt = false;
      var o = u.firstBaseUpdate, f = u.lastBaseUpdate, r = u.shared.pending;
      if (r !== null) {
        u.shared.pending = null;
        var d = r, s = d.next;
        d.next = null, f === null ? o = s : f.next = s, f = d;
        var c = e.alternate;
        c !== null && (c = c.updateQueue, r = c.lastBaseUpdate, r !== f && (r === null ? c.firstBaseUpdate = s : r.next = s, c.lastBaseUpdate = d));
      }
      if (o !== null) {
        var L = u.baseState;
        f = 0, c = s = d = null, r = o;
        do {
          var n = r.lane & -536870913, p = n !== r.lane;
          if (p ? (F & n) === n : (l & n) === n) {
            n !== 0 && n === Il && (Ls = true), c !== null && (c = c.next = { lane: 0, tag: r.tag, payload: r.payload, callback: null, next: null });
            e: {
              var g = e, y = r;
              n = a;
              var b = t;
              switch (y.tag) {
                case 1:
                  if (g = y.payload, typeof g == "function") {
                    L = g.call(b, L, n);
                    break e;
                  }
                  L = g;
                  break e;
                case 3:
                  g.flags = g.flags & -65537 | 128;
                case 0:
                  if (g = y.payload, n = typeof g == "function" ? g.call(b, L, n) : g, n == null) break e;
                  L = ee({}, L, n);
                  break e;
                case 2:
                  kt = true;
              }
            }
            n = r.callback, n !== null && (e.flags |= 64, p && (e.flags |= 8192), p = u.callbacks, p === null ? u.callbacks = [n] : p.push(n));
          } else p = { lane: n, tag: r.tag, payload: r.payload, callback: r.callback, next: null }, c === null ? (s = c = p, d = L) : c = c.next = p, f |= n;
          if (r = r.next, r === null) {
            if (r = u.shared.pending, r === null) break;
            p = r, r = p.next, p.next = null, u.lastBaseUpdate = p, u.shared.pending = null;
          }
        } while (true);
        c === null && (d = L), u.baseState = d, u.firstBaseUpdate = s, u.lastBaseUpdate = c, o === null && (u.shared.lanes = 0), $t |= f, e.lanes = f, e.memoizedState = L;
      }
    }
    function Xp(e, a) {
      if (typeof e != "function") throw Error(C(191, e));
      e.call(a);
    }
    function jp(e, a) {
      var t = e.callbacks;
      if (t !== null) for (e.callbacks = null, e = 0; e < t.length; e++) Xp(t[e], a);
    }
    var Jt = Wa(null), ur = Wa(0);
    function Gc(e, a) {
      e = ht, oe(ur, e), oe(Jt, a), ht = e | a.baseLanes;
    }
    function hs() {
      oe(ur, ht), oe(Jt, Jt.current);
    }
    function yn() {
      ht = ur.current, Be(Jt), Be(ur);
    }
    var qe = Wa(null), Ne = null;
    function Gt(e) {
      var a = e.alternate;
      oe(Ee, Ee.current & 1), oe(qe, e), Ne === null && (a === null || Jt.current !== null || a.memoizedState !== null) && (Ne = e);
    }
    function xs(e) {
      oe(Ee, Ee.current), oe(qe, e), Ne === null && (Ne = e);
    }
    function Yp(e) {
      e.tag === 22 ? (oe(Ee, Ee.current), oe(qe, e), Ne === null && (Ne = e)) : Vt();
    }
    function Vt() {
      oe(Ee, Ee.current), oe(qe, qe.current);
    }
    function ta(e) {
      Be(qe), Ne === e && (Ne = null), Be(Ee);
    }
    var Ee = Wa(0);
    function yo(e, a) {
      oe(qe, qe.current), oe(Ee, a);
    }
    function vn(e) {
      Be(Ee), Be(qe), Ne === e && (Ne = null);
    }
    function or(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Js(t) || Kn(t))) return a;
        } else if (a.tag === 19 && a.memoizedProps.revealOrder !== "independent") {
          if ((a.flags & 128) !== 0) return a;
        } else if (a.child !== null) {
          a.child.return = a, a = a.child;
          continue;
        }
        if (a === e) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e) return null;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
      return null;
    }
    var mt = 0, q = null, J = null, Le = null, fr = false, ru = false, vl = false, rr = 0, vo = 0, du = null, vS = 0;
    function ie() {
      throw Error(C(321));
    }
    function bn(e, a) {
      if (a === null) return false;
      for (var t = 0; t < a.length && t < e.length; t++) if (!sa(e[t], a[t])) return false;
      return true;
    }
    function An(e, a, t, l, u, o) {
      return mt = o, q = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, B.H = e === null || e.memoizedState === null ? bL : AL, vl = false, o = t(l, u), vl = false, ru && (o = Qp(a, t, l, u)), Zp(e), o;
    }
    function Zp(e) {
      B.H = dr;
      var a = J !== null && J.next !== null;
      if (mt = 0, Le = J = q = null, fr = false, vo = 0, du = null, a) throw Error(C(300));
      e === null || xe || (e = e.dependencies, e !== null && tr(e) && (xe = true));
    }
    function Qp(e, a, t, l) {
      q = e;
      var u = 0;
      do {
        if (ru && (du = null), vo = 0, ru = false, 25 <= u) throw Error(C(301));
        if (u += 1, Le = J = null, e.updateQueue != null) {
          var o = e.updateQueue;
          o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
        }
        B.H = kS, o = a(t, l);
      } while (ru);
      return o;
    }
    function bS() {
      var e = B.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? Ho(a) : a, e = e.useState()[0], (J !== null ? J.memoizedState : null) !== e && (q.flags |= 1024), a;
    }
    function Tn() {
      var e = rr !== 0;
      return rr = 0, e;
    }
    function wn(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function Mn(e) {
      if (fr) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        fr = false;
      }
      mt = 0, Le = J = q = null, ru = false, vo = rr = 0, du = null;
    }
    function Xe() {
      var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
      return Le === null ? q.memoizedState = Le = e : Le = Le.next = e, Le;
    }
    function pe() {
      if (J === null) {
        var e = q.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = J.next;
      var a = Le === null ? q.memoizedState : Le.next;
      if (a !== null) Le = a, J = e;
      else {
        if (e === null) throw q.alternate === null ? Error(C(467)) : Error(C(310));
        J = e, e = { memoizedState: J.memoizedState, baseState: J.baseState, baseQueue: J.baseQueue, queue: J.queue, next: null }, Le === null ? q.memoizedState = Le = e : Le = Le.next = e;
      }
      return Le;
    }
    function kr() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Ho(e) {
      var a = vo;
      return vo += 1, du === null && (du = []), e = Fp(du, e, a), a = q, (Le === null ? a.memoizedState : Le.next) === null && (a = a.alternate, B.H = a === null || a.memoizedState === null ? bL : AL), e;
    }
    function Br(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return Ho(e);
        if (e.$$typeof === oC) return;
        if (e.$$typeof === Xa) return ke(e);
      }
      throw Error(C(438, String(e)));
    }
    function Rn(e) {
      var a = null, t = q.updateQueue;
      if (t !== null && (a = t.memoCache), a == null) {
        var l = q.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = { data: l.data.map(function(u) {
          return u.slice();
        }), index: 0 })));
      }
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = kr(), q.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0) for (t = a.data[a.index] = Array(e), l = 0; l < e; l++) t[l] = uC;
      return a.index++, t;
    }
    function pt(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function qf(e) {
      var a = pe();
      return Dn(a, J, e);
    }
    function Dn(e, a, t) {
      var l = e.queue;
      if (l === null) throw Error(C(311));
      l.lastRenderedReducer = t;
      var u = e.baseQueue, o = l.pending;
      if (o !== null) {
        if (u !== null) {
          var f = u.next;
          u.next = o.next, o.next = f;
        }
        a.baseQueue = u = o, l.pending = null;
      }
      if (o = e.baseState, u === null) e.memoizedState = o;
      else {
        a = u.next;
        var r = f = null, d = null, s = a, c = false;
        do {
          var L = s.lane & -536870913;
          if (L !== s.lane ? (F & L) === L : (mt & L) === L) {
            var n = s.revertLane;
            if (n === 0) d !== null && (d = d.next = { lane: 0, revertLane: 0, gesture: null, action: s.action, hasEagerState: s.hasEagerState, eagerState: s.eagerState, next: null }), L === Il && (c = true);
            else if ((mt & n) === n) {
              s = s.next, n === Il && (c = true);
              continue;
            } else L = { lane: 0, revertLane: s.revertLane, gesture: null, action: s.action, hasEagerState: s.hasEagerState, eagerState: s.eagerState, next: null }, d === null ? (r = d = L, f = o) : d = d.next = L, q.lanes |= n, $t |= n;
            L = s.action, vl && t(o, L), o = s.hasEagerState ? s.eagerState : t(o, L);
          } else n = { lane: L, revertLane: s.revertLane, gesture: s.gesture, action: s.action, hasEagerState: s.hasEagerState, eagerState: s.eagerState, next: null }, d === null ? (r = d = n, f = o) : d = d.next = n, q.lanes |= L, $t |= L;
          s = s.next;
        } while (s !== null && s !== a);
        if (d === null ? f = o : d.next = r, !sa(o, e.memoizedState) && (xe = true, c && (t = ou, t !== null))) throw t;
        e.memoizedState = o, e.baseState = f, e.baseQueue = d, l.lastRenderedState = o;
      }
      return u === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Dd(e) {
      var a = pe(), t = a.queue;
      if (t === null) throw Error(C(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, u = t.pending, o = a.memoizedState;
      if (u !== null) {
        t.pending = null;
        var f = u = u.next;
        do
          o = e(o, f.action), f = f.next;
        while (f !== u);
        sa(o, a.memoizedState) || (xe = true), a.memoizedState = o, a.baseQueue === null && (a.baseState = o), t.lastRenderedState = o;
      }
      return [o, l];
    }
    function Kp(e, a, t) {
      var l = q, u = pe(), o = H;
      if (o) {
        if (t === void 0) throw Error(C(407));
        t = t();
      } else t = a();
      var f = !sa((J || u).memoizedState, t);
      if (f && (u.memoizedState = t, xe = true), u = u.queue, kn($p.bind(null, l, u, e), [e]), e = u.getSnapshot !== a || f || Le !== null && (Le.memoizedState.tag & 1) !== 0, Lu(e ? 9 : 8, { destroy: void 0 }, Wp.bind(null, l, u, t, a), null), e) {
        if (l.flags |= 2048, $ === null) throw Error(C(349));
        o || (mt & 127) !== 0 || Jp(l, a, t);
      }
      return t;
    }
    function Jp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = q.updateQueue, a === null ? (a = kr(), q.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function Wp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, eL(a) && aL(e);
    }
    function $p(e, a, t) {
      return t(function() {
        eL(a) && aL(e);
      });
    }
    function eL(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !sa(e, t);
      } catch {
        return true;
      }
    }
    function aL(e) {
      var a = Rl(e, 2);
      a !== null && Je(a, e, 2);
    }
    function gs(e) {
      var a = Xe();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), vl) {
          Et(true);
          try {
            t();
          } finally {
            Et(false);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: pt, lastRenderedState: e }, a;
    }
    function tL(e, a, t, l) {
      return e.baseState = t, Dn(e, J, typeof l == "function" ? l : pt);
    }
    function AS(e, a, t, l, u) {
      if (Or(e)) throw Error(C(485));
      if (e = a.action, e !== null) {
        var o = { payload: u, action: e, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(f) {
          o.listeners.push(f);
        } };
        B.T !== null ? t(true) : o.isTransition = false, l(o), t = a.pending, t === null ? (o.next = a.pending = o, lL(a, o)) : (o.next = t.next, a.pending = t.next = o);
      }
    }
    function lL(e, a) {
      var t = a.action, l = a.payload, u = e.state;
      if (a.isTransition) {
        var o = B.T, f = {};
        f.types = o !== null ? o.types : null, B.T = f;
        try {
          var r = t(u, l), d = B.S;
          d !== null && d(f, r), Vc(e, a, r);
        } catch (s) {
          Cs(e, a, s);
        } finally {
          o !== null && f.types !== null && (o.types = f.types), B.T = o;
        }
      } else try {
        o = t(u, l), Vc(e, a, o);
      } catch (s) {
        Cs(e, a, s);
      }
    }
    function Vc(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(function(l) {
        Xc(e, a, l);
      }, function(l) {
        return Cs(e, a, l);
      }) : Xc(e, a, t);
    }
    function Xc(e, a, t) {
      a.status = "fulfilled", a.value = t, uL(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, lL(e, t)));
    }
    function Cs(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, uL(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function uL(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function oL(e, a) {
      return a;
    }
    function jc(e, a) {
      if (H) {
        var t = $.formState;
        if (t !== null) {
          e: {
            var l = q;
            if (H) {
              if (ue) {
                a: {
                  for (var u = ue, o = Ia; u.nodeType !== 8; ) {
                    if (!o) {
                      u = null;
                      break a;
                    }
                    if (u = ya(u.nextSibling), u === null) {
                      u = null;
                      break a;
                    }
                  }
                  o = u.data, u = o === "F!" || o === "F" ? u : null;
                }
                if (u) {
                  ue = ya(u.nextSibling), l = u.data === "F!";
                  break e;
                }
              }
              Kt(l);
            }
            l = false;
          }
          l && (a = t[0]);
        }
      }
      return t = Xe(), t.memoizedState = t.baseState = a, l = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: oL, lastRenderedState: a }, t.queue = l, t = IL.bind(null, q, l), l.dispatch = t, l = gs(false), o = qn.bind(null, q, false, l.queue), l = Xe(), u = { state: a, dispatch: null, action: e, pending: null }, l.queue = u, t = AS.bind(null, q, u, o, t), u.dispatch = t, l.memoizedState = e, [a, t, false];
    }
    function Yc(e) {
      var a = pe();
      return fL(a, J, e);
    }
    function fL(e, a, t) {
      if (a = Dn(e, a, oL)[0], e = qf(pt)[0], typeof a == "object" && a !== null && typeof a.then == "function") try {
        var l = Ho(a);
      } catch (f) {
        throw f === wu ? Dr : f;
      }
      else l = a;
      a = pe();
      var u = a.queue, o = u.dispatch;
      return t !== a.memoizedState && (q.flags |= 2048, Lu(9, { destroy: void 0 }, TS.bind(null, u, t), null)), [l, o, e];
    }
    function TS(e, a) {
      e.action = a;
    }
    function Zc(e) {
      var a = pe(), t = J;
      if (t !== null) return fL(a, t, e);
      pe(), a = a.memoizedState, t = pe();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, false];
    }
    function Lu(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = q.updateQueue, a === null && (a = kr(), q.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function rL() {
      return pe().memoizedState;
    }
    function zf(e, a, t, l) {
      var u = Xe();
      q.flags |= e, u.memoizedState = Lu(1 | a, { destroy: void 0 }, t, l === void 0 ? null : l);
    }
    function Er(e, a, t, l) {
      var u = pe();
      l = l === void 0 ? null : l;
      var o = u.memoizedState.inst;
      J !== null && l !== null && bn(l, J.memoizedState.deps) ? u.memoizedState = Lu(a, o, t, l) : (q.flags |= e, u.memoizedState = Lu(1 | a, o, t, l));
    }
    function Qc(e, a) {
      zf(8390656, 8, e, a);
    }
    function kn(e, a) {
      Er(2048, 8, e, a);
    }
    function wS(e) {
      q.flags |= 4;
      var a = q.updateQueue;
      if (a === null) a = kr(), q.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function dL(e) {
      var a = pe().memoizedState;
      return wS({ ref: a, nextImpl: e }), function() {
        if ((V & 2) !== 0) throw Error(C(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function sL(e, a) {
      return Er(4, 2, e, a);
    }
    function nL(e, a) {
      return Er(4, 4, e, a);
    }
    function iL(e, a) {
      if (typeof a == "function") {
        e = e();
        var t = a(e);
        return function() {
          typeof t == "function" ? t() : a(null);
        };
      }
      if (a != null) return e = e(), a.current = e, function() {
        a.current = null;
      };
    }
    function cL(e, a, t) {
      t = t != null ? t.concat([e]) : null, Er(4, 4, iL.bind(null, a, e), t);
    }
    function Bn() {
    }
    function mL(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && bn(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function pL(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && bn(a, l[1])) return l[0];
      if (l = e(), vl) {
        Et(true);
        try {
          e();
        } finally {
          Et(false);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function En(e, a, t) {
      return t === void 0 || (mt & 1073741824) !== 0 && (F & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = fh(), q.lanes |= e, $t |= e, t);
    }
    function LL(e, a, t, l) {
      return sa(t, a) ? t : Jt.current !== null ? (e = En(e, t, l), sa(e, a) || (xe = true), e) : (mt & 106) === 0 || (mt & 1073741824) !== 0 && (F & 261930) === 0 ? (xe = true, e.memoizedState = t) : (e = fh(), q.lanes |= e, $t |= e, a);
    }
    function hL(e, a, t, l, u) {
      var o = X.p;
      X.p = o !== 0 && 8 > o ? o : 8;
      var f = B.T, r = {};
      r.types = f !== null ? f.types : null, B.T = r, qn(e, false, a, t);
      try {
        var d = u(), s = B.S;
        if (s !== null && s(r, d), d !== null && typeof d == "object" && typeof d.then == "function") {
          var c = yS(d, l);
          so(e, a, c, da(e));
        } else so(e, a, l, da(e));
      } catch (L) {
        so(e, a, { then: function() {
        }, status: "rejected", reason: L }, da());
      } finally {
        X.p = o, f !== null && r.types !== null && (f.types = r.types), B.T = f;
      }
    }
    function MS() {
    }
    function Ss(e, a, t, l) {
      if (e.tag !== 5) throw Error(C(476));
      var u = xL(e).queue;
      hL(e, u, a, ml, t === null ? MS : function() {
        return gL(e), t(l);
      });
    }
    function xL(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = { memoizedState: ml, baseState: ml, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: pt, lastRenderedState: ml }, next: null };
      var t = {};
      return a.next = { memoizedState: t, baseState: t, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: pt, lastRenderedState: t }, next: null }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function gL(e) {
      var a = xL(e);
      a.next === null && (a = e.alternate.memoizedState), so(e, a.next.queue, {}, da());
    }
    function On() {
      return ke(yu);
    }
    function CL() {
      return pe().memoizedState;
    }
    function SL() {
      return pe().memoizedState;
    }
    function RS(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = da();
            e = _t(t);
            var l = Ft(a, e, t);
            l !== null && (Je(l, a, t), oo(l, a, t)), a = { cache: gn() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function DS(e, a, t) {
      var l = da();
      t = { lane: l, revertLane: 0, gesture: null, action: t, hasEagerState: false, eagerState: null, next: null }, Or(e) ? yL(a, t) : (t = Ln(e, a, t, l), t !== null && (Je(t, e, l), vL(t, a, l)));
    }
    function IL(e, a, t) {
      var l = da();
      so(e, a, t, l);
    }
    function so(e, a, t, l) {
      var u = { lane: l, revertLane: 0, gesture: null, action: t, hasEagerState: false, eagerState: null, next: null };
      if (Or(e)) yL(a, u);
      else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = a.lastRenderedReducer, o !== null)) try {
          var f = a.lastRenderedState, r = o(f, t);
          if (u.hasEagerState = true, u.eagerState = r, sa(r, f)) return Mr(e, a, u, 0), $ === null && wr(), false;
        } catch {
        }
        if (t = Ln(e, a, u, l), t !== null) return Je(t, e, l), vL(t, a, l), true;
      }
      return false;
    }
    function qn(e, a, t, l) {
      if (l = { lane: 2, revertLane: jn(), gesture: null, action: l, hasEagerState: false, eagerState: null, next: null }, Or(e)) {
        if (a) throw Error(C(479));
      } else a = Ln(e, t, l, 2), a !== null && Je(a, e, 2);
    }
    function Or(e) {
      var a = e.alternate;
      return e === q || a !== null && a === q;
    }
    function yL(e, a) {
      ru = fr = true;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function vL(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, rp(e, t);
      }
    }
    var dr = { readContext: ke, use: Br, useCallback: ie, useContext: ie, useEffect: ie, useImperativeHandle: ie, useLayoutEffect: ie, useInsertionEffect: ie, useMemo: ie, useReducer: ie, useRef: ie, useState: ie, useDebugValue: ie, useDeferredValue: ie, useTransition: ie, useSyncExternalStore: ie, useId: ie, useHostTransitionStatus: ie, useFormState: ie, useActionState: ie, useOptimistic: ie, useMemoCache: ie, useCacheRefresh: ie, useEffectEvent: ie }, bL = { readContext: ke, use: Br, useCallback: function(e, a) {
      return Xe().memoizedState = [e, a === void 0 ? null : a], e;
    }, useContext: ke, useEffect: Qc, useImperativeHandle: function(e, a, t) {
      t = t != null ? t.concat([e]) : null, zf(4194308, 4, iL.bind(null, a, e), t);
    }, useLayoutEffect: function(e, a) {
      return zf(4194308, 4, e, a);
    }, useInsertionEffect: function(e, a) {
      zf(4, 2, e, a);
    }, useMemo: function(e, a) {
      var t = Xe();
      a = a === void 0 ? null : a;
      var l = e();
      if (vl) {
        Et(true);
        try {
          e();
        } finally {
          Et(false);
        }
      }
      return t.memoizedState = [l, a], l;
    }, useReducer: function(e, a, t) {
      var l = Xe();
      if (t !== void 0) {
        var u = t(a);
        if (vl) {
          Et(true);
          try {
            t(a);
          } finally {
            Et(false);
          }
        }
      } else u = a;
      return l.memoizedState = l.baseState = u, e = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: u }, l.queue = e, e = e.dispatch = DS.bind(null, q, e), [l.memoizedState, e];
    }, useRef: function(e) {
      var a = Xe();
      return e = { current: e }, a.memoizedState = e;
    }, useState: function(e) {
      e = gs(e);
      var a = e.queue, t = IL.bind(null, q, a);
      return a.dispatch = t, [e.memoizedState, t];
    }, useDebugValue: Bn, useDeferredValue: function(e, a) {
      var t = Xe();
      return En(t, e, a);
    }, useTransition: function() {
      var e = gs(false);
      return e = hL.bind(null, q, e.queue, true, false), Xe().memoizedState = e, [false, e];
    }, useSyncExternalStore: function(e, a, t) {
      var l = q, u = Xe();
      if (H) {
        if (t === void 0) throw Error(C(407));
        t = t();
      } else {
        if (t = a(), $ === null) throw Error(C(349));
        (F & 127) !== 0 || Jp(l, a, t);
      }
      u.memoizedState = t;
      var o = { value: t, getSnapshot: a };
      return u.queue = o, Qc($p.bind(null, l, o, e), [e]), l.flags |= 2048, Lu(9, { destroy: void 0 }, Wp.bind(null, l, o, t, a), null), t;
    }, useId: function() {
      var e = Xe(), a = $.identifierPrefix;
      if (H) {
        var t = Za, l = Ya;
        t = (l & ~(1 << 32 - ra(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = rr++, 0 < t && (a += "H" + t.toString(32)), a += "_";
      } else t = vS++, a = "_" + a + "r_" + t.toString(32) + "_";
      return e.memoizedState = a;
    }, useHostTransitionStatus: On, useFormState: jc, useActionState: jc, useOptimistic: function(e) {
      var a = Xe();
      a.memoizedState = a.baseState = e;
      var t = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
      return a.queue = t, a = qn.bind(null, q, true, t), t.dispatch = a, [e, a];
    }, useMemoCache: Rn, useCacheRefresh: function() {
      return Xe().memoizedState = RS.bind(null, q);
    }, useEffectEvent: function(e) {
      var a = Xe(), t = { impl: e };
      return a.memoizedState = t, function() {
        if ((V & 2) !== 0) throw Error(C(440));
        return t.impl.apply(void 0, arguments);
      };
    } }, AL = { readContext: ke, use: Br, useCallback: mL, useContext: ke, useEffect: kn, useImperativeHandle: cL, useInsertionEffect: sL, useLayoutEffect: nL, useMemo: pL, useReducer: qf, useRef: rL, useState: function() {
      return qf(pt);
    }, useDebugValue: Bn, useDeferredValue: function(e, a) {
      var t = pe();
      return LL(t, J.memoizedState, e, a);
    }, useTransition: function() {
      var e = qf(pt)[0], a = pe().memoizedState;
      return [typeof e == "boolean" ? e : Ho(e), a];
    }, useSyncExternalStore: Kp, useId: CL, useHostTransitionStatus: On, useFormState: Yc, useActionState: Yc, useOptimistic: function(e, a) {
      var t = pe();
      return tL(t, J, e, a);
    }, useMemoCache: Rn, useCacheRefresh: SL, useEffectEvent: dL }, kS = { readContext: ke, use: Br, useCallback: mL, useContext: ke, useEffect: kn, useImperativeHandle: cL, useInsertionEffect: sL, useLayoutEffect: nL, useMemo: pL, useReducer: Dd, useRef: rL, useState: function() {
      return Dd(pt);
    }, useDebugValue: Bn, useDeferredValue: function(e, a) {
      var t = pe();
      return J === null ? En(t, e, a) : LL(t, J.memoizedState, e, a);
    }, useTransition: function() {
      var e = Dd(pt)[0], a = pe().memoizedState;
      return [typeof e == "boolean" ? e : Ho(e), a];
    }, useSyncExternalStore: Kp, useId: CL, useHostTransitionStatus: On, useFormState: Zc, useActionState: Zc, useOptimistic: function(e, a) {
      var t = pe();
      return J !== null ? tL(t, J, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
    }, useMemoCache: Rn, useCacheRefresh: SL, useEffectEvent: dL };
    function kd(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : ee({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Is = { enqueueSetState: function(e, a, t) {
      e = e._reactInternals;
      var l = da(), u = _t(l);
      u.payload = a, t != null && (u.callback = t), a = Ft(e, u, l), a !== null && (Je(a, e, l), oo(a, e, l));
    }, enqueueReplaceState: function(e, a, t) {
      e = e._reactInternals;
      var l = da(), u = _t(l);
      u.tag = 1, u.payload = a, t != null && (u.callback = t), a = Ft(e, u, l), a !== null && (Je(a, e, l), oo(a, e, l));
    }, enqueueForceUpdate: function(e, a) {
      e = e._reactInternals;
      var t = da(), l = _t(t);
      l.tag = 2, a != null && (l.callback = a), a = Ft(e, l, t), a !== null && (Je(a, e, t), oo(a, e, t));
    } };
    function Kc(e, a, t, l, u, o, f) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, o, f) : a.prototype && a.prototype.isPureReactComponent ? !go(t, l) || !go(u, o) : true;
    }
    function Jc(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Is.enqueueReplaceState(a, a.state, null);
    }
    function bl(e, a) {
      var t = a;
      if ("ref" in a) {
        t = {};
        for (var l in a) l !== "ref" && (t[l] = a[l]);
      }
      if (e = e.defaultProps) {
        t === a && (t = ee({}, t));
        for (var u in e) t[u] === void 0 && (t[u] = e[u]);
      }
      return t;
    }
    function TL(e) {
      Wf(e);
    }
    function wL(e) {
      console.error(e);
    }
    function ML(e) {
      Wf(e);
    }
    function sr(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function Wc(e, a, t) {
      try {
        var l = e.onCaughtError;
        l(t.value, { componentStack: t.stack, errorBoundary: a.tag === 1 ? a.stateNode : null });
      } catch (u) {
        setTimeout(function() {
          throw u;
        });
      }
    }
    function ys(e, a, t) {
      return t = _t(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        sr(e, a);
      }, t;
    }
    function RL(e) {
      return e = _t(e), e.tag = 3, e;
    }
    function DL(e, a, t, l) {
      var u = t.type.getDerivedStateFromError;
      if (typeof u == "function") {
        var o = l.value;
        e.payload = function() {
          return u(o);
        }, e.callback = function() {
          Wc(a, t, l);
        };
      }
      var f = t.stateNode;
      f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
        Wc(a, t, l), typeof u != "function" && (Xt === null ? Xt = /* @__PURE__ */ new Set([this]) : Xt.add(this));
        var r = l.stack;
        this.componentDidCatch(l.value, { componentStack: r !== null ? r : "" });
      });
    }
    function BS(e, a, t, l, u) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && Cl(a, t, u, true), t = qe.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
            case 19:
              return Ne === null ? xr() : t.alternate === null && ce === 0 && (ce = 3), t.flags &= -257, t.flags |= 65536, t.lanes = u, l === lr ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Hd(e, l, u)), false;
            case 22:
              return t.flags |= 65536, l === lr ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([l]) }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Hd(e, l, u)), false;
          }
          throw Error(C(435, t.tag));
        }
        return Hd(e, l, u), xr(), false;
      }
      if (H) return a = qe.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = u, l !== ns && (e = Error(C(422), { cause: l }), So(Sa(e, t)))) : (l !== ns && (a = Error(C(423), { cause: l }), So(Sa(a, t))), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, l = Sa(l, t), u = ys(e.stateNode, l, u), Rd(e, u), ce !== 4 && (ce = 2)), false;
      var o = Error(C(520), { cause: l });
      if (o = Sa(o, t), mo === null ? mo = [o] : mo.push(o), ce !== 4 && (ce = 2), a === null) return true;
      l = Sa(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = u & -u, t.lanes |= e, e = ys(t.stateNode, l, e), Rd(t, e), false;
          case 1:
            if (a = t.type, o = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Xt === null || !Xt.has(o)))) return t.flags |= 65536, u &= -u, t.lanes |= u, u = RL(u), DL(u, e, t, l), Rd(t, u), false;
            break;
          case 22:
            if (t.memoizedState !== null) return t.flags |= 65536, false;
        }
        t = t.return;
      } while (t !== null);
      return false;
    }
    var zn = Error(C(461)), xe = false;
    function ge(e, a, t, l) {
      a.child = e === null ? Vp(a, null, t, l) : yl(a, e.child, t, l);
    }
    function $c(e, a, t, l, u) {
      t = t.render;
      var o = a.ref;
      if ("ref" in l) {
        var f = {};
        for (var r in l) r !== "ref" && (f[r] = l[r]);
      } else f = l;
      return Sl(a), l = An(e, a, t, f, o, u), r = Tn(), e !== null && !xe ? (wn(e, a, u), Lt(e, a, u)) : (H && r && Rr(a), a.flags |= 1, ge(e, a, l, u), a.child);
    }
    function em(e, a, t, l, u) {
      if (e === null) {
        var o = t.type;
        return typeof o == "function" && !hn(o) && o.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = o, kL(e, a, o, l, u)) : (e = Bf(t.type, null, l, a, a.mode, u), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (o = e.child, !Hn(e, u)) {
        var f = o.memoizedProps;
        if (t = t.compare, t = t !== null ? t : go, t(f, l) && e.ref === a.ref) return Lt(e, a, u);
      }
      return a.flags |= 1, e = st(o, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function kL(e, a, t, l, u) {
      if (e !== null) {
        var o = e.memoizedProps;
        if (go(o, l) && e.ref === a.ref) if (xe = false, a.pendingProps = l = o, Hn(e, u)) (e.flags & 131072) !== 0 && (xe = true);
        else return a.lanes = e.lanes, Lt(e, a, u);
      }
      return vs(e, a, t, l, u);
    }
    function BL(e, a, t, l) {
      var u = l.children, o = e !== null ? e.memoizedState : null;
      if (e === null && a.stateNode === null && (a.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), l.mode === "hidden") {
        if ((a.flags & 128) !== 0) {
          if (o = o !== null ? o.baseLanes | t : t, e !== null) {
            for (l = a.child = e.child, u = 0; l !== null; ) u = u | l.lanes | l.childLanes, l = l.sibling;
            l = u & ~o;
          } else l = 0, a.child = null;
          return am(e, a, o, t, l);
        }
        if ((t & 536870912) !== 0) a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Of(a, o !== null ? o.cachePool : null), o !== null ? Gc(a, o) : hs(), Yp(a);
        else return l = a.lanes = 536870912, am(e, a, o !== null ? o.baseLanes | t : t, t, l);
      } else o !== null ? (Of(a, o.cachePool), Gc(a, o), Vt(), a.memoizedState = null) : (e !== null && Of(a, null), hs(), Vt());
      return ge(e, a, u, t), a.child;
    }
    function no(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), a.sibling;
    }
    function am(e, a, t, l, u) {
      var o = Cn();
      return o = o === null ? null : { parent: he._currentValue, pool: o }, a.memoizedState = { baseLanes: t, cachePool: o }, e !== null && Of(a, null), hs(), Yp(a), e !== null && Cl(e, a, l, true), a.childLanes = u, null;
    }
    function Uf(e, a) {
      return a = qr({ mode: a.mode, children: a.children }, e.mode), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function tm(e, a, t) {
      return yl(a, e.child, null, t), e = Uf(a, a.pendingProps), e.flags |= 2, ta(a), a.memoizedState = null, e;
    }
    function ES(e, a, t) {
      var l = a.pendingProps, u = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (H) {
          if (l.mode === "hidden") return e = Uf(a, l), a.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, no(null, e);
          if (xs(a), (e = ue) ? (e = Bh(e, Ia), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = { dehydrated: e, treeContext: Qt !== null ? { id: Ya, overflow: Za } : null, retryLane: 536870912, hydrationErrors: null }, t = Up(e), t.return = a, a.child = t, Me = a, ue = null)) : e = null, e === null) throw Kt(a);
          return a.lanes = 536870912, null;
        }
        return Uf(a, l);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var f = o.dehydrated;
        if (xs(a), u) if (a.flags & 256) a.flags &= -257, a = tm(e, a, t);
        else if (a.memoizedState !== null) a.child = e.child, a.flags |= 128, a = null;
        else throw Error(C(558));
        else if (xe || Cl(e, a, t, false), u = (t & e.childLanes) !== 0, xe || u) {
          if (Jt.current === null) {
            if (l = $, l !== null && (f = dp(l, t), f !== 0 && f !== o.retryLane)) throw o.retryLane = f, Rl(e, f), Je(l, e, f), zn;
            xr();
          }
          a = tm(e, a, t);
        } else e = o.treeContext, ue = ya(f.nextSibling), Me = a, H = true, Nt = null, Ia = false, e !== null && Pp(a, e), a = Uf(a, l), a.flags |= 134221824;
        return a;
      }
      return e = st(e.child, { mode: l.mode, children: l.children }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function _l(e, a) {
      var t = a.ref;
      if (t === null) e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object") throw Error(C(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function vs(e, a, t, l, u) {
      return Sl(a), t = An(e, a, t, l, void 0, u), l = Tn(), e !== null && !xe ? (wn(e, a, u), Lt(e, a, u)) : (H && l && Rr(a), a.flags |= 1, ge(e, a, t, u), a.child);
    }
    function lm(e, a, t, l, u, o) {
      return Sl(a), a.updateQueue = null, t = Qp(a, l, t, u), Zp(e), l = Tn(), e !== null && !xe ? (wn(e, a, o), Lt(e, a, o)) : (H && l && Rr(a), a.flags |= 1, ge(e, a, t, o), a.child);
    }
    function um(e, a, t, l, u) {
      if (Sl(a), a.stateNode === null) {
        var o = Wl, f = t.contextType;
        typeof f == "object" && f !== null && (o = ke(f)), o = new t(l, o), a.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Is, a.stateNode = o, o._reactInternals = a, o = a.stateNode, o.props = l, o.state = a.memoizedState, o.refs = {}, In(a), f = t.contextType, o.context = typeof f == "object" && f !== null ? ke(f) : Wl, o.state = a.memoizedState, f = t.getDerivedStateFromProps, typeof f == "function" && (kd(a, t, f, l), o.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), f !== o.state && Is.enqueueReplaceState(o, o.state, null), ro(a, l, o, u), fo(), o.state = a.memoizedState), typeof o.componentDidMount == "function" && (a.flags |= 4194308), l = true;
      } else if (e === null) {
        o = a.stateNode;
        var r = a.memoizedProps, d = bl(t, r);
        o.props = d;
        var s = o.context, c = t.contextType;
        f = Wl, typeof c == "object" && c !== null && (f = ke(c));
        var L = t.getDerivedStateFromProps;
        c = typeof L == "function" || typeof o.getSnapshotBeforeUpdate == "function", r = a.pendingProps !== r, c || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (r || s !== f) && Jc(a, o, l, f), kt = false;
        var n = a.memoizedState;
        o.state = n, ro(a, l, o, u), fo(), s = a.memoizedState, r || n !== s || kt ? (typeof L == "function" && (kd(a, t, L, l), s = a.memoizedState), (d = kt || Kc(a, t, d, l, n, s, f)) ? (c || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = s), o.props = l, o.state = s, o.context = f, l = d) : (typeof o.componentDidMount == "function" && (a.flags |= 4194308), l = false);
      } else {
        o = a.stateNode, ps(e, a), f = a.memoizedProps, c = bl(t, f), o.props = c, L = a.pendingProps, n = o.context, s = t.contextType, d = Wl, typeof s == "object" && s !== null && (d = ke(s)), r = t.getDerivedStateFromProps, (s = typeof r == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== L || n !== d) && Jc(a, o, l, d), kt = false, n = a.memoizedState, o.state = n, ro(a, l, o, u), fo();
        var p = a.memoizedState;
        f !== L || n !== p || kt || e !== null && e.dependencies !== null && tr(e.dependencies) ? (typeof r == "function" && (kd(a, t, r, l), p = a.memoizedState), (c = kt || Kc(a, t, c, l, n, p, d) || e !== null && e.dependencies !== null && tr(e.dependencies)) ? (s || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(l, p, d), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(l, p, d)), typeof o.componentDidUpdate == "function" && (a.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = p), o.props = l, o.state = p, o.context = d, l = c) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), l = false);
      }
      return o = l, _l(e, a), l = (a.flags & 128) !== 0, o || l ? (o = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : o.render(), a.flags |= 1, e !== null && l ? (a.child = yl(a, e.child, null, u), a.child = yl(a, null, t, u)) : ge(e, a, t, u), a.memoizedState = o.state, e = a.child) : e = Lt(e, a, u), e;
    }
    function om(e, a, t, l) {
      return gl(), a.flags |= 256, ge(e, a, t, l), a.child;
    }
    var bs = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function As(e) {
      return { baseLanes: e, cachePool: _p() };
    }
    function Ts(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= ua), e;
    }
    function EL(e, a, t) {
      var l = a.pendingProps, u = false, o = (a.flags & 128) !== 0, f;
      if ((f = o) || (f = e !== null && e.memoizedState === null ? false : (Ee.current & 2) !== 0), f && (u = true, a.flags &= -129), f = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (H) {
          if (u ? Gt(a) : Vt(), (e = ue) ? (e = Bh(e, Ia), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = { dehydrated: e, treeContext: Qt !== null ? { id: Ya, overflow: Za } : null, retryLane: 536870912, hydrationErrors: null }, t = Up(e), t.return = a, a.child = t, Me = a, ue = null)) : e = null, e === null) throw Kt(a);
          return Kn(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        return o = l.children, l = l.fallback, u ? (Vt(), u = a.mode, o = qr({ mode: "hidden", children: o }, u), l = pl(l, u, t, null), o.return = a, l.return = a, o.sibling = l, a.child = o, l = a.child, l.memoizedState = As(t), l.childLanes = Ts(e, f, t), a.memoizedState = bs, no(null, l)) : (Gt(a), Un(a, o));
      }
      var r = e.memoizedState;
      if (r !== null) {
        var d = r.dehydrated;
        if (d !== null) return OS(e, a, o, f, l, d, r, t);
      }
      return u ? (Vt(), u = l.fallback, o = a.mode, r = e.child, d = r.sibling, l = st(r, { mode: "hidden", children: l.children }), l.subtreeFlags = r.subtreeFlags & 1206910976, d !== null ? u = st(d, u) : (u = pl(u, o, t, null), u.flags |= 2), u.return = a, l.return = a, l.sibling = u, a.child = l, no(null, l), l = a.child, u = e.child.memoizedState, u === null ? u = As(t) : (o = u.cachePool, o !== null ? (r = he._currentValue, o = o.parent !== r ? { parent: r, pool: r } : o) : o = _p(), u = { baseLanes: u.baseLanes | t, cachePool: o }), l.memoizedState = u, l.childLanes = Ts(e, f, t), a.memoizedState = bs, no(e.child, l)) : (Gt(a), t = e.child, e = t.sibling, t = st(t, { mode: "visible", children: l.children }), t.return = a, t.sibling = null, e !== null && (f = a.deletions, f === null ? (a.deletions = [e], a.flags |= 16) : f.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Un(e, a) {
      return a = qr({ mode: "visible", children: a }, e.mode), a.return = e, e.child = a;
    }
    function qr(e, a) {
      return e = Ke(22, e, null, a), e.lanes = 0, e;
    }
    function gf(e, a, t) {
      return yl(a, e.child, null, t), e = Un(a, a.pendingProps.children), e.flags |= 2, a.memoizedState = null, e;
    }
    function OS(e, a, t, l, u, o, f, r) {
      if (t) return a.flags & 256 ? (Gt(a), a.flags &= -257, gf(e, a, r)) : a.memoizedState !== null ? (Vt(), a.child = e.child, a.flags |= 128, null) : (Vt(), o = u.fallback, f = a.mode, u = qr({ mode: "visible", children: u.children }, f), o = pl(o, f, r, null), o.flags |= 2, u.return = a, o.return = a, u.sibling = o, a.child = u, yl(a, e.child, null, r), u = a.child, u.memoizedState = As(r), u.childLanes = Ts(e, l, r), a.memoizedState = bs, no(null, u));
      if (Gt(a), Kn(o)) {
        if (l = o.nextSibling && o.nextSibling.dataset, l) var d = l.dgst;
        return l = d, l !== "" && (u = Error(C(419)), u.stack = "", u.digest = l, So({ value: u, source: null, stack: null })), gf(e, a, r);
      }
      if (xe || Cl(e, a, r, false), l = (r & e.childLanes) !== 0, xe || l) {
        if (Jt.current !== null) return gf(e, a, r);
        if (l = $, l !== null && (u = dp(l, r), u !== 0 && u !== f.retryLane)) throw f.retryLane = u, Rl(e, u), Je(l, e, u), zn;
        return Js(o) || xr(), gf(e, a, r);
      }
      return Js(o) ? (a.flags |= 192, a.child = e.child, null) : (e = f.treeContext, ue = ya(o.nextSibling), Me = a, H = true, Nt = null, Ia = false, e !== null && Pp(a, e), a = Un(a, u.children), a.flags |= 134221824, a);
    }
    function fm(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), Ef(e.return, a, t);
    }
    function rm(e) {
      for (var a = null; e !== null; ) {
        var t = e.alternate;
        t !== null && or(t) === null && (a = e), e = e.sibling;
      }
      return a;
    }
    function Cf(e, a, t, l, u, o) {
      var f = e.memoizedState;
      f === null ? e.memoizedState = { isBackwards: a, rendering: null, renderingStartTime: 0, last: l, tail: t, tailMode: u, treeForkCount: o } : (f.isBackwards = a, f.rendering = null, f.renderingStartTime = 0, f.last = l, f.tail = t, f.tailMode = u, f.treeForkCount = o);
    }
    function Bd(e) {
      var a = e.child;
      for (e.child = null; a !== null; ) {
        var t = a.sibling;
        a.sibling = e.child, e.child = a, a = t;
      }
    }
    function ws(e, a, t) {
      var l = a.pendingProps, u = l.revealOrder, o = l.tail;
      l = l.children;
      var f = Ee.current;
      if (a.flags & 128) return yo(a, f), null;
      var r = (f & 2) !== 0;
      if (r ? (f = f & 1 | 2, a.flags |= 128) : f &= 1, yo(a, f), u === "backwards" && e !== null ? (Bd(e), ge(e, a, l, t), Bd(e)) : ge(e, a, l, t), l = H ? Co : 0, !r && e !== null && (e.flags & 128) !== 0) e: for (e = a.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && fm(e, t, a);
        else if (e.tag === 19) fm(e, t, a);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === a) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === a) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      switch (u) {
        case "backwards":
          t = rm(a.child), t === null ? (u = a.child, a.child = null) : (u = t.sibling, t.sibling = null, Bd(a)), Cf(a, true, u, null, o, l);
          break;
        case "unstable_legacy-backwards":
          for (t = null, u = a.child, a.child = null; u !== null; ) {
            if (e = u.alternate, e !== null && or(e) === null) {
              a.child = u;
              break;
            }
            e = u.sibling, u.sibling = t, t = u, u = e;
          }
          Cf(a, true, t, null, o, l);
          break;
        case "together":
          Cf(a, false, null, null, void 0, l);
          break;
        case "independent":
          a.memoizedState = null;
          break;
        default:
          t = rm(a.child), t === null ? (u = a.child, a.child = null) : (u = t.sibling, t.sibling = null), Cf(a, false, u, t, o, l);
      }
      return a.child;
    }
    function dm(e, a, t) {
      var l = a.pendingProps;
      return qt(a, a.type, l.value), ge(e, a, l.children, t), a.child;
    }
    function Lt(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), $t |= a.lanes, (t & a.childLanes) === 0) if (e !== null) {
        if (Cl(e, a, t, false), (t & a.childLanes) === 0) return null;
      } else return null;
      if (e !== null && a.child !== e.child) throw Error(C(153));
      if (a.child !== null) {
        for (e = a.child, t = st(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; ) e = e.sibling, t = t.sibling = st(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Hn(e, a) {
      return (e.lanes & a) !== 0 ? true : (e = e.dependencies, !!(e !== null && tr(e)));
    }
    function qS(e, a, t) {
      switch (a.tag) {
        case 3:
          Zf(a, a.stateNode.containerInfo), qt(a, he, e.memoizedState.cache), gl();
          break;
        case 27:
        case 5:
          es(a);
          break;
        case 4:
          Zf(a, a.stateNode.containerInfo);
          break;
        case 10:
          qt(a, a.type, a.memoizedProps.value);
          break;
        case 31:
          if (a.memoizedState !== null) return a.flags |= 128, xs(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null) {
            if (l.dehydrated !== null) return Gt(a), a.flags |= 128, null;
            l = Cl(e, a, t, false);
            var u = a.child.childLanes;
            return l || (t & u) !== 0 ? EL(e, a, t) : (Gt(a), e = Lt(e, a, t), e !== null ? e.sibling : null);
          }
          Gt(a);
          break;
        case 19:
          if (a.flags & 128) return ws(e, a, t);
          if (u = (e.flags & 128) !== 0, l = (t & a.childLanes) !== 0, l || (Cl(e, a, t, false), l = (t & a.childLanes) !== 0), u) {
            if (l) return ws(e, a, t);
            a.flags |= 128;
          }
          if (u = a.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), yo(a, Ee.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, BL(e, a, t, a.pendingProps);
        case 24:
          qt(a, he, e.memoizedState.cache);
      }
      return Lt(e, a, t);
    }
    function OL(e, a, t) {
      if (e !== null) if (e.memoizedProps !== a.pendingProps) xe = true;
      else {
        if (!Hn(e, t) && (a.flags & 128) === 0) return xe = false, qS(e, a, t);
        xe = (e.flags & 131072) !== 0;
      }
      else xe = false, H && (a.flags & 1048576) !== 0 && Hp(a, Co, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = sl(a.elementType), a.type = e, typeof e == "function") hn(e) ? (l = bl(e, l), a.tag = 1, a = um(null, a, e, l, t)) : (a.tag = 0, a = vs(null, a, e, l, t));
            else {
              if (e != null) {
                var u = e.$$typeof;
                if (u === tn) {
                  a.tag = 11, a = $c(null, a, e, l, t);
                  break e;
                } else if (u === ln) {
                  a.tag = 14, a = em(null, a, e, l, t);
                  break e;
                } else if (u === Xa) {
                  a.tag = 10, a.type = e, a = dm(null, a, t);
                  break e;
                }
              }
              throw a = Wd(e) || e, Error(C(306, a, ""));
            }
          }
          return a;
        case 0:
          return vs(e, a, a.type, a.pendingProps, t);
        case 1:
          return l = a.type, u = bl(l, a.pendingProps), um(e, a, l, u, t);
        case 3:
          e: {
            if (Zf(a, a.stateNode.containerInfo), e === null) throw Error(C(387));
            l = a.pendingProps;
            var o = a.memoizedState;
            u = o.element, ps(e, a), ro(a, l, null, t);
            var f = a.memoizedState;
            if (l = f.cache, qt(a, he, l), l !== o.cache && cs(a, [he], t, true), fo(), l = f.element, o.isDehydrated) if (o = { element: l, isDehydrated: false, cache: f.cache }, a.updateQueue.baseState = o, a.memoizedState = o, a.flags & 256) {
              a = om(e, a, l, t);
              break e;
            } else if (l !== u) {
              u = Sa(Error(C(424)), a), So(u), a = om(e, a, l, t);
              break e;
            } else for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, ue = ya(e.firstChild), Me = a, H = true, Nt = null, Ia = true, t = Vp(a, null, l, t), a.child = t; t; ) t.flags = t.flags & -3 | 134221824, t = t.sibling;
            else {
              if (gl(), l === u) {
                a = Lt(e, a, t);
                break e;
              }
              ge(e, a, l, t);
            }
            a = a.child;
          }
          return a;
        case 26:
          return _l(e, a), e === null ? (t = qm(a.type, null, a.pendingProps, null)) ? a.memoizedState = t : H || (a.stateNode = vh(a.type, a.pendingProps, Pt.current, a)) : a.memoizedState = qm(a.type, e.memoizedProps, a.pendingProps, e.memoizedState), null;
        case 27:
          return es(a), e === null && H && (l = a.stateNode = Eh(a.type, a.pendingProps, Pt.current), Me = a, Ia = true, u = ue, al(a.type) ? (Ws = u, ue = ya(l.firstChild)) : ue = u), ge(e, a, a.pendingProps.children, t), _l(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && H && ((u = l = ue) && (l = wI(l, a.type, a.pendingProps, Ia), l !== null ? (a.stateNode = l, Me = a, ue = ya(l.firstChild), Ia = false, u = true) : u = false), u || Kt(a)), es(a), u = a.type, o = a.pendingProps, f = e !== null ? e.memoizedProps : null, l = o.children, Zs(u, o) ? l = null : f !== null && Zs(u, f) && (a.flags |= 32), a.memoizedState !== null && (u = An(e, a, bS, null, null, t), yu._currentValue = u), _l(e, a), ge(e, a, l, t), a.child;
        case 6:
          return e === null && H && ((e = t = ue) && (t = MI(t, a.pendingProps, Ia), t !== null ? (a.stateNode = t, Me = a, ue = null, e = true) : e = false), e || Kt(a)), null;
        case 13:
          return EL(e, a, t);
        case 4:
          return Zf(a, a.stateNode.containerInfo), l = a.pendingProps, e === null ? a.child = yl(a, null, l, t) : ge(e, a, l, t), a.child;
        case 11:
          return $c(e, a, a.type, a.pendingProps, t);
        case 7:
          return l = a.pendingProps, _l(e, a), ge(e, a, l, t), a.child;
        case 8:
          return ge(e, a, a.pendingProps.children, t), a.child;
        case 12:
          return ge(e, a, a.pendingProps.children, t), a.child;
        case 10:
          return dm(e, a, t);
        case 9:
          return u = a.type._context, l = a.pendingProps.children, Sl(a), u = ke(u), l = l(u), a.flags |= 1, ge(e, a, l, t), a.child;
        case 14:
          return em(e, a, a.type, a.pendingProps, t);
        case 15:
          return kL(e, a, a.type, a.pendingProps, t);
        case 19:
          return ws(e, a, t);
        case 31:
          return ES(e, a, t);
        case 22:
          return BL(e, a, t, a.pendingProps);
        case 24:
          return Sl(a), l = ke(he), e === null ? (u = Cn(), u === null && (u = $, o = gn(), u.pooledCache = o, o.refCount++, o !== null && (u.pooledCacheLanes |= t), u = o), a.memoizedState = { parent: l, cache: u }, In(a), qt(a, he, u)) : ((e.lanes & t) !== 0 && (ps(e, a), ro(a, null, null, t), fo()), u = e.memoizedState, o = a.memoizedState, u.parent !== l ? (u = { parent: l, cache: l }, a.memoizedState = u, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = u), qt(a, he, l)) : (l = o.cache, qt(a, he, l), l !== u.cache && cs(a, [he], t, true))), ge(e, a, a.pendingProps.children, t), a.child;
        case 30:
          return a.stateNode === null && (a.stateNode = { autoName: null, paired: null, clones: null, ref: null }), l = a.pendingProps, l.name != null && l.name !== "auto" ? a.flags |= e === null ? 18882560 : 18874368 : H && Rr(a), e !== null && e.memoizedProps.name !== l.name ? a.flags |= 4194816 : _l(e, a), ge(e, a, l.children, t), a.child;
        case 29:
          throw a.pendingProps;
      }
      throw Error(C(156, a.tag));
    }
    function ft(e) {
      e.flags |= 4;
    }
    function Ed(e, a, t, l, u) {
      var o;
      if ((o = (e.mode & 32) !== 0) && (o = t === null ? Hm(a, l) : Hm(a, l) && (l.src !== t.src || l.srcSet !== t.srcSet)), o) {
        if (e.flags |= 16777216, (u & 335544128) === u) if (e.stateNode.complete) e.flags |= 8192;
        else if (sh()) e.flags |= 8192;
        else throw hl = lr, Sn;
      } else e.flags &= -16777217;
    }
    function sm(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0) e.flags &= -16777217;
      else if (e.flags |= 16777216, !Uh(a)) if (sh()) e.flags |= 8192;
      else throw hl = lr, Sn;
    }
    function Sf(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? op() : 536870912, e.lanes |= a, hu |= a);
    }
    function ju(e, a) {
      if (!H) switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var t = e.tail, l = null; t !== null; ) t.alternate !== null && (l = t), t = t.sibling;
          l === null ? a || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (a = e.tail, t = null; a !== null; ) a.alternate !== null && (t = a), a = a.sibling;
          t === null ? e.tail = null : t.sibling = null;
      }
    }
    function le(e) {
      var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
      if (a) for (var u = e.child; u !== null; ) t |= u.lanes | u.childLanes, l |= u.subtreeFlags & 1206910976, l |= u.flags & 1206910976, u.return = e, u = u.sibling;
      else for (u = e.child; u !== null; ) t |= u.lanes | u.childLanes, l |= u.subtreeFlags, l |= u.flags, u.return = e, u = u.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function zS(e, a, t) {
      var l = a.pendingProps;
      switch (xn(a), a.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return le(a), null;
        case 1:
          return le(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), nt(he), cu(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (Pl(a) ? ft(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Md())), le(a), null;
        case 26:
          var u = a.type, o = a.memoizedState;
          return e === null ? (ft(a), o !== null ? (le(a), sm(a, o)) : (le(a), Ed(a, u, null, l, t))) : o ? o !== e.memoizedState ? (ft(a), le(a), sm(a, o)) : (le(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && ft(a), le(a), Ed(a, u, e, l, t)), null;
        case 27:
          if (Qf(a), t = Pt.current, u = a.type, e !== null && a.stateNode != null) e.memoizedProps !== l && ft(a);
          else {
            if (!l) {
              if (a.stateNode === null) throw Error(C(166));
              return le(a), a.subtreeFlags &= -33554433, null;
            }
            e = Qa.current, Pl(a) ? zc(a, e) : (e = Eh(u, l, t), a.stateNode = e, ft(a));
          }
          return le(a), a.subtreeFlags &= -33554433, null;
        case 5:
          if (Qf(a), u = a.type, e !== null && a.stateNode != null) e.memoizedProps !== l && ft(a);
          else {
            if (!l) {
              if (a.stateNode === null) throw Error(C(166));
              return le(a), a.subtreeFlags &= -33554433, null;
            }
            if (o = Qa.current, Pl(a)) zc(a, o);
            else {
              var f = To(Pt.current);
              switch (o) {
                case 1:
                  o = f.createElementNS("http://www.w3.org/2000/svg", u);
                  break;
                case 2:
                  o = f.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                  break;
                default:
                  switch (u) {
                    case "svg":
                      o = f.createElementNS("http://www.w3.org/2000/svg", u);
                      break;
                    case "math":
                      o = f.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                      break;
                    case "script":
                      o = f.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
                      break;
                    case "select":
                      o = typeof l.is == "string" ? f.createElement("select", { is: l.is }) : f.createElement("select"), l.multiple ? o.multiple = true : l.size && (o.size = l.size);
                      break;
                    default:
                      o = typeof l.is == "string" ? f.createElement(u, { is: l.is }) : f.createElement(u);
                  }
              }
              o[De] = a, o[$e] = l;
              e: for (f = a.child; f !== null; ) {
                if (f.tag === 5 || f.tag === 6) o.appendChild(f.stateNode);
                else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                  f.child.return = f, f = f.child;
                  continue;
                }
                if (f === a) break e;
                for (; f.sibling === null; ) {
                  if (f.return === null || f.return === a) break e;
                  f = f.return;
                }
                f.sibling.return = f.return, f = f.sibling;
              }
              a.stateNode = o;
              e: switch (Oe(o, u, l), u) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break e;
                case "img":
                  l = true;
                  break e;
                default:
                  l = false;
              }
              l && ft(a);
            }
          }
          return le(a), a.subtreeFlags &= -33554433, Ed(a, a.type, e === null ? null : e.memoizedProps, a.pendingProps, t), null;
        case 6:
          if (e && a.stateNode != null) e.memoizedProps !== l && ft(a);
          else {
            if (typeof l != "string" && a.stateNode === null) throw Error(C(166));
            if (e = Pt.current, Pl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, u = Me, u !== null) switch (u.tag) {
                case 27:
                case 5:
                  l = u.memoizedProps;
              }
              e[De] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === true || Ih(e.nodeValue, t)), e || Kt(a, true);
            } else e = To(e).createTextNode(l), e[De] = a, a.stateNode = e;
          }
          return le(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = Pl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(C(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(557));
                e[De] = a;
              } else gl(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              le(a), e = false;
            } else t = Md(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = true;
            if (!e) return a.flags & 256 ? (ta(a), a) : (ta(a), null);
            if ((a.flags & 128) !== 0) throw Error(C(558));
          }
          return le(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (u = Pl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!u) throw Error(C(318));
                if (u = a.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(C(317));
                u[De] = a;
              } else gl(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              le(a), u = false;
            } else u = Md(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = true;
            if (!u) return a.flags & 256 ? (ta(a), a) : (ta(a), null);
          }
          return ta(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, u = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (u = l.alternate.memoizedState.cachePool.pool), o = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (o = l.memoizedState.cachePool.pool), o !== u && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Sf(a, a.updateQueue), le(a), null);
        case 4:
          return cu(), e === null && Yn(a.stateNode.containerInfo), a.flags |= 67108864, le(a), null;
        case 10:
          return nt(a.type), le(a), null;
        case 19:
          if (vn(a), l = a.memoizedState, l === null) return le(a), null;
          if (u = (a.flags & 128) !== 0, o = l.rendering, o === null) if (u) ju(l, false);
          else {
            if (ce !== 0 || e !== null && (e.flags & 128) !== 0) for (e = a.child; e !== null; ) {
              if (o = or(e), o !== null) {
                for (a.flags |= 128, ju(l, false), e = o.updateQueue, a.updateQueue = e, Sf(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; ) zp(t, e), t = t.sibling;
                return yo(a, Ee.current & 1 | 2), H && rt(a, l.treeForkCount), a.child;
              }
              e = e.sibling;
            }
            l.tail !== null && oa() > Lr && (a.flags |= 128, u = true, ju(l, false), a.lanes = 4194304);
          }
          else {
            if (!u) if (e = or(o), e !== null) {
              if (a.flags |= 128, u = true, e = e.updateQueue, a.updateQueue = e, Sf(a, e), ju(l, true), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !o.alternate && !H) return le(a), null;
            } else 2 * oa() - l.renderingStartTime > Lr && t !== 536870912 && (a.flags |= 128, u = true, ju(l, false), a.lanes = 4194304);
            l.isBackwards ? (o.sibling = a.child, a.child = o) : (e = l.last, e !== null ? e.sibling = o : a.child = o, l.last = o);
          }
          if (l.tail !== null) {
            e = l.tail;
            e: {
              for (t = e; t !== null; ) {
                if (t.alternate !== null) {
                  t = false;
                  break e;
                }
                t = t.sibling;
              }
              t = true;
            }
            return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = oa(), e.sibling = null, o = Ee.current, o = u ? o & 1 | 2 : o & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !t || H ? yo(a, o) : (t = o, oe(qe, a), oe(Ee, t), Ne === null && (Ne = a)), H && rt(a, l.treeForkCount), e;
          }
          return le(a), null;
        case 22:
        case 23:
          return ta(a), yn(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (le(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : le(a), t = a.updateQueue, t !== null && Sf(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && Be(Ll), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), nt(he), le(a), null;
        case 25:
          return null;
        case 30:
          return a.flags |= 33554432, le(a), null;
      }
      throw Error(C(156, a.tag));
    }
    function US(e, a) {
      switch (xn(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return nt(he), cu(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return Qf(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (ta(a), a.alternate === null) throw Error(C(340));
            gl();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (ta(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null) throw Error(C(340));
            gl();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return vn(a), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, e = a.memoizedState, e !== null && (e.rendering = null, e.tail = null), a.flags |= 4, a) : null;
        case 4:
          return cu(), null;
        case 10:
          return nt(a.type), null;
        case 22:
        case 23:
          return ta(a), yn(), e !== null && Be(Ll), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return nt(he), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function qL(e, a) {
      switch (xn(a), a.tag) {
        case 3:
          nt(he), cu();
          break;
        case 26:
        case 27:
        case 5:
          Qf(a);
          break;
        case 4:
          cu();
          break;
        case 31:
          a.memoizedState !== null && ta(a);
          break;
        case 13:
          ta(a);
          break;
        case 19:
          vn(a);
          break;
        case 10:
          nt(a.type);
          break;
        case 22:
        case 23:
          ta(a), yn(), e !== null && Be(Ll);
          break;
        case 24:
          nt(he);
      }
    }
    function Po(e, a) {
      try {
        var t = a.updateQueue, l = t !== null ? t.lastEffect : null;
        if (l !== null) {
          var u = l.next;
          t = u;
          do {
            if ((t.tag & e) === e) {
              l = void 0;
              var o = t.create, f = t.inst;
              l = o(), f.destroy = l;
            }
            t = t.next;
          } while (t !== u);
        }
      } catch (r) {
        Q(a, a.return, r);
      }
    }
    function Wt(e, a, t) {
      try {
        var l = a.updateQueue, u = l !== null ? l.lastEffect : null;
        if (u !== null) {
          var o = u.next;
          l = o;
          do {
            if ((l.tag & e) === e) {
              var f = l.inst, r = f.destroy;
              if (r !== void 0) {
                f.destroy = void 0, u = a;
                var d = t, s = r;
                try {
                  s();
                } catch (c) {
                  Q(u, d, c);
                }
              }
            }
            l = l.next;
          } while (l !== o);
        }
      } catch (c) {
        Q(a, a.return, c);
      }
    }
    function zL(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          jp(a, t);
        } catch (l) {
          Q(e, e.return, l);
        }
      }
    }
    function UL(e, a, t) {
      t.props = bl(e.type, e.memoizedProps), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        Q(e, a, l);
      }
    }
    function Ga(e, a) {
      try {
        var t = e.ref;
        if (t !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var l = e.stateNode;
              break;
            case 30:
              var u = e.stateNode, o = ct(e.memoizedProps, u);
              (u.ref === null || u.ref.name !== o) && (u.ref = wh(o)), l = u.ref;
              break;
            case 7:
              if (e.stateNode === null) {
                var f = new na(e);
                We(e.child, false, AI, f, void 0, void 0), e.stateNode = f;
              }
              l = e.stateNode;
              break;
            default:
              l = e.stateNode;
          }
          typeof t == "function" ? e.refCleanup = t(l) : t.current = l;
        }
      } catch (r) {
        Q(e, a, r);
      }
    }
    function Re(e, a) {
      var t = e.ref, l = e.refCleanup;
      if (t !== null) if (typeof l == "function") try {
        l();
      } catch (u) {
        Q(e, a, u);
      } finally {
        e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
      }
      else if (typeof t == "function") try {
        t(null);
      } catch (u) {
        Q(e, a, u);
      }
      else t.current = null;
    }
    function nr(e, a) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && a !== null) for (var t = 0; t < a.length; t++) kh(e.stateNode, a[t]);
    }
    function nm(e) {
      for (var a = e.return; a !== null && (Nn(a) && kh(e.stateNode, a.stateNode), !Pn(a)); ) a = a.return;
    }
    function io(e) {
      for (var a = e.return; a !== null && (Nn(a) && TI(e.stateNode, a.stateNode), !Pn(a)); ) a = a.return;
    }
    function Pn(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function Nn(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function Ms(e) {
      var a = e.type, t = e.memoizedProps, l = e.stateNode;
      try {
        e: switch (a) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            t.autoFocus && l.focus();
            break e;
          case "img":
            t.src ? l.src = t.src : t.srcSet && (l.srcset = t.srcSet);
        }
      } catch (u) {
        Q(e, e.return, u);
      }
    }
    function Od(e, a, t) {
      try {
        var l = e.stateNode;
        rI(l, e.type, t, a), l[$e] = a;
      } catch (u) {
        Q(e, e.return, u);
      }
    }
    function HL(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && al(e.type) || e.tag === 4;
    }
    function qd(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || HL(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && al(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Rs(e, a, t, l) {
      var u = e.tag;
      if (u === 5 || u === 6) u = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(u, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(u), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = ja)), nr(e, l), G = true;
      else if (u !== 4 && (u === 27 && (nr(e, l), l = null, al(e.type) && (t = e.stateNode, a = null)), e = e.child, e !== null)) for (Rs(e, a, t, l), e = e.sibling; e !== null; ) Rs(e, a, t, l), e = e.sibling;
    }
    function ir(e, a, t, l) {
      var u = e.tag;
      if (u === 5 || u === 6) u = e.stateNode, a ? t.insertBefore(u, a) : t.appendChild(u), nr(e, l), G = true;
      else if (u !== 4 && (u === 27 && (nr(e, l), l = null, al(e.type) && (t = e.stateNode)), e = e.child, e !== null)) for (ir(e, a, t, l), e = e.sibling; e !== null; ) ir(e, a, t, l), e = e.sibling;
    }
    function PL(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, u = a.attributes; u.length; ) a.removeAttributeNode(u[0]);
        Oe(a, l, t), a[De] = e, a[$e] = t;
      } catch (o) {
        Q(e, e.return, o);
      }
    }
    var cr = false, la = null;
    function im(e) {
      (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (cr = true);
    }
    var Va = null;
    function cm() {
      var e = Va;
      return Va = null, e;
    }
    var Qe = 0;
    function Mu(e, a, t, l, u) {
      return Qe = 0, NL(e.child, a, t, l, u);
    }
    function NL(e, a, t, l, u) {
      for (var o = false; e !== null; ) {
        if (e.tag === 5) {
          var f = e.stateNode;
          if (l !== null) {
            var r = Qs(f);
            l.push(r), r.view && (o = true);
          } else o || Qs(f).view && (o = true);
          cr = true, bh(f, Qe === 0 ? a : a + "_" + Qe, t), Qe++;
        } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || NL(e.child, a, t, l, u) && (o = true));
        e = e.sibling;
      }
      return o;
    }
    function Ja(e, a) {
      for (; e !== null; ) e.tag === 5 ? Ah(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && a || Ja(e.child, a)), e = e.sibling;
    }
    function Hf(e) {
      if ((e.subtreeFlags & 18874368) !== 0) for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Hf(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var a = e.memoizedProps;
          if (a.name == null || a.name === "auto") throw Error(C(544));
          var t = a.name;
          a = gt(a.default, a.share), a !== "none" && (Mu(e, t, a, null, false) || Ja(e.child, false));
        }
        e = e.sibling;
      }
    }
    function Ds(e, a) {
      if (e.tag === 30) {
        var t = e.stateNode, l = e.memoizedProps, u = ct(l, t), o = gt(l.default, t.paired ? l.share : l.enter);
        o !== "none" ? Mu(e, u, o, null, false) ? (Hf(e), t.paired || a || xu(e, l.onEnter)) : Ja(e.child, false) : Hf(e);
      } else if ((e.subtreeFlags & 33554432) !== 0) for (e = e.child; e !== null; ) Ds(e, a), e = e.sibling;
      else Hf(e);
    }
    function ks(e) {
      if (la !== null && la.size !== 0) {
        var a = la;
        if ((e.subtreeFlags & 18874368) !== 0) for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var t = e.memoizedProps, l = t.name;
              if (l != null && l !== "auto") {
                var u = a.get(l);
                if (u !== void 0) {
                  var o = gt(t.default, t.share);
                  if (o !== "none" && (Mu(e, l, o, null, false) ? (o = e.stateNode, u.paired = o, o.paired = u, xu(e, t.onShare)) : Ja(e.child, false)), a.delete(l), a.size === 0) break;
                }
              }
            }
            ks(e);
          }
          e = e.sibling;
        }
      }
    }
    function Bs(e) {
      if (e.tag === 30) {
        var a = e.memoizedProps, t = ct(a, e.stateNode), l = la !== null ? la.get(t) : void 0, u = gt(a.default, l !== void 0 ? a.share : a.exit);
        u !== "none" && (Mu(e, t, u, null, false) ? l !== void 0 ? (u = e.stateNode, l.paired = u, u.paired = l, la.delete(t), xu(e, a.onShare)) : xu(e, a.onExit) : Ja(e.child, false)), la !== null && ks(e);
      } else if ((e.subtreeFlags & 33554432) !== 0) for (e = e.child; e !== null; ) Bs(e), e = e.sibling;
      else la !== null && ks(e);
    }
    function _L(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var a = e.memoizedProps, t = ct(a, e.stateNode);
          a = gt(a.default, a.update), e.flags &= -5, a !== "none" && Mu(e, t, a, e.memoizedState = [], false);
        } else (e.subtreeFlags & 33554432) !== 0 && _L(e);
        e = e.sibling;
      }
    }
    function Es(e) {
      if ((e.subtreeFlags & 18874368) !== 0) for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var a = e.stateNode;
            a.paired !== null && (a.paired = null, Ja(e.child, false));
          }
          Es(e);
        }
        e = e.sibling;
      }
    }
    function Pf(e) {
      if (e.tag === 30) e.stateNode.paired = null, Ja(e.child, false), Es(e);
      else if ((e.subtreeFlags & 33554432) !== 0) for (e = e.child; e !== null; ) Pf(e), e = e.sibling;
      else Es(e);
    }
    function FL(e) {
      for (e = e.child; e !== null; ) e.tag === 30 ? Ja(e.child, false) : (e.subtreeFlags & 33554432) !== 0 && FL(e), e = e.sibling;
    }
    function _n(e, a, t, l, u, o, f) {
      for (var r = false; a !== null; ) {
        if (a.tag === 5) {
          var d = a.stateNode;
          if (o !== null && Qe < o.length) {
            var s = o[Qe], c = Qs(d);
            (s.view || c.view) && (r = true);
            var L;
            if (L = (e.flags & 4) === 0) if (c.clip) L = true;
            else {
              L = s.rect;
              var n = c.rect;
              L = L.y !== n.y || L.x !== n.x || L.height !== n.height || L.width !== n.width;
            }
            L && (e.flags |= 4), c.abs ? c = !s.abs : (s = s.rect, c = c.rect, c = s.height !== c.height || s.width !== c.width), c && (e.flags |= 32);
          } else e.flags |= 32;
          (e.flags & 4) !== 0 && bh(d, Qe === 0 ? t : t + "_" + Qe, u), r && (e.flags & 4) !== 0 || (Va === null && (Va = []), Va.push(d, Qe === 0 ? l : l + "_" + Qe, a.memoizedProps)), Qe++;
        } else (a.tag !== 22 || a.memoizedState === null) && (a.tag === 30 && f ? e.flags |= a.flags & 32 : _n(e, a.child, t, l, u, o, f) && (r = true));
        a = a.sibling;
      }
      return r;
    }
    function GL(e, a) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps, l = e.stateNode, u = ct(t, l), o = gt(t.default, t.update);
          if (a) {
            l = l.clones;
            var f = l === null ? null : l.map(mI);
          } else f = e.memoizedState, e.memoizedState = null;
          l = e;
          var r = e.child;
          Qe = 0, u = _n(l, r, u, u, o, f, false), (e.flags & 4) !== 0 && u && (a || xu(e, t.onUpdate));
        } else (e.subtreeFlags & 33554432) !== 0 && GL(e, a);
        e = e.sibling;
      }
    }
    var Ae = false, j = false, Na = false, zd = false, mm = typeof WeakSet == "function" ? WeakSet : Set, Te = null, _a = false, eo = false, mr = false, Os = false;
    function HS(e, a, t) {
      if (e = e.containerInfo, js = vu, e = Mp(e), mn(e)) {
        if ("selectionStart" in e) var l = { start: e.selectionStart, end: e.selectionEnd };
        else e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var u = l.getSelection && l.getSelection();
          if (u && u.rangeCount !== 0) {
            l = u.anchorNode;
            var o = u.anchorOffset, f = u.focusNode;
            u = u.focusOffset;
            try {
              l.nodeType, f.nodeType;
            } catch {
              l = null;
              break e;
            }
            var r = 0, d = -1, s = -1, c = 0, L = 0, n = e, p = null;
            a: for (; ; ) {
              for (var g; n !== l || o !== 0 && n.nodeType !== 3 || (d = r + o), n !== f || u !== 0 && n.nodeType !== 3 || (s = r + u), n.nodeType === 3 && (r += n.nodeValue.length), (g = n.firstChild) !== null; ) p = n, n = g;
              for (; ; ) {
                if (n === e) break a;
                if (p === l && ++c === o && (d = r), p === f && ++L === u && (s = r), (g = n.nextSibling) !== null) break;
                n = p, p = n.parentNode;
              }
              n = g;
            }
            l = d === -1 || s === -1 ? null : { start: d, end: s };
          } else l = null;
        }
        l = l || { start: 0, end: 0 };
      } else l = null;
      for (Ys = { focusedElem: e, selectionRange: l }, vu = false, t = (t & 335544064) === t, Te = a, a = t ? 9270 : 1024; Te !== null; ) {
        if (e = Te, t && (l = e.deletions, l !== null)) for (o = 0; o < l.length; o++) t && Bs(l[o]);
        if (e.alternate === null && (e.flags & 2) !== 0) t && im(e), If(t);
        else {
          if (e.tag === 22) {
            if (l = e.alternate, e.memoizedState !== null) {
              l !== null && l.memoizedState === null && t && Bs(l), If(t);
              continue;
            } else if (l !== null && l.memoizedState !== null) {
              t && im(e), If(t);
              continue;
            }
          }
          l = e.child, (e.subtreeFlags & a) !== 0 && l !== null ? (l.return = e, Te = l) : (t && _L(e), If(t));
        }
      }
      la = null;
    }
    function If(e) {
      for (; Te !== null; ) {
        var a = Te, t = e, l = a.alternate, u = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((u & 1024) !== 0 && l !== null) {
              t = void 0, u = l.memoizedProps, l = l.memoizedState;
              var o = a.stateNode;
              try {
                var f = bl(a.type, u);
                t = o.getSnapshotBeforeUpdate(f, l), o.__reactInternalSnapshotBeforeUpdate = t;
              } catch (r) {
                Q(a, a.return, r);
              }
            }
            break;
          case 3:
            if ((u & 1024) !== 0) {
              if (l = a.stateNode.containerInfo, t = l.nodeType, t === 9) Ks(l);
              else if (t === 1) switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ks(l);
                  break;
                default:
                  l.textContent = "";
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            t && l !== null && (t = ct(l.memoizedProps, l.stateNode), u = a.memoizedProps, u = gt(u.default, u.update), u !== "none" && Mu(l, t, u, l.memoizedState = [], true));
            break;
          default:
            if ((u & 1024) !== 0) throw Error(C(163));
        }
        if (l = a.sibling, l !== null) {
          l.return = a.return, Te = l;
          break;
        }
        Te = a.return;
      }
    }
    function VL(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Fa(e, t), l & 4 && Po(5, t);
          break;
        case 1:
          if (Fa(e, t), l & 4) if (e = t.stateNode, a === null) try {
            e.componentDidMount();
          } catch (f) {
            Q(t, t.return, f);
          }
          else {
            var u = bl(t.type, a.memoizedProps);
            a = a.memoizedState;
            try {
              e.componentDidUpdate(u, a, e.__reactInternalSnapshotBeforeUpdate);
            } catch (f) {
              Q(t, t.return, f);
            }
          }
          l & 64 && zL(t), l & 512 && Ga(t, t.return);
          break;
        case 3:
          if (Fa(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
            if (a = null, t.child !== null) switch (t.child.tag) {
              case 27:
              case 5:
                a = t.child.stateNode;
                break;
              case 1:
                a = t.child.stateNode;
            }
            try {
              jp(e, a);
            } catch (f) {
              Q(t, t.return, f);
            }
          }
          break;
        case 27:
          a === null && l & 4 && PL(t);
        case 26:
        case 5:
          Fa(e, t), a === null && l & 4 && Ms(t), l & 512 && Ga(t, t.return);
          break;
        case 12:
          Fa(e, t);
          break;
        case 31:
          Fa(e, t), l & 4 && ZL(e, t);
          break;
        case 13:
          Fa(e, t), l & 4 && QL(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = KS.bind(null, t), RI(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Ae, !l) {
            var o = a !== null && a.memoizedState !== null || j;
            a = Ae, u = j, Ae = l, (j = o) && !u ? (l = 2, (t.subtreeFlags & 8772) !== 0 && (l |= 1), Da(e, t, l)) : Fa(e, t), Ae = a, j = u;
          }
          break;
        case 30:
          Fa(e, t), l & 512 && Ga(t, t.return);
          break;
        case 7:
          l & 512 && Ga(t, t.return);
        default:
          Fa(e, t);
      }
    }
    function qs(e, a) {
      for (e = e.child; e !== null; ) XL(e, a), e = e.sibling;
    }
    function XL(e, a) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var t = e.stateNode;
            if (a) {
              var l = t.style;
              typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
            } else {
              var u = e.stateNode, o = e.memoizedProps.style, f = o != null && o.hasOwnProperty("display") ? o.display : null;
              u.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
            }
          } catch (d) {
            Q(e, e.return, d);
          }
          zs(e, a);
          break;
        case 6:
          try {
            e.stateNode.nodeValue = a ? "" : e.memoizedProps, G = true;
          } catch (d) {
            Q(e, e.return, d);
          }
          break;
        case 18:
          try {
            var r = e.stateNode;
            a ? Rm(r, true) : Rm(e.stateNode, false);
          } catch (d) {
            Q(e, e.return, d);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && qs(e, a);
          break;
        default:
          qs(e, a);
      }
    }
    function zs(e, a) {
      if (e.subtreeFlags & 67108864) for (e = e.child; e !== null; ) {
        e: {
          var t = e, l = a;
          switch (t.tag) {
            case 4:
              XL(t, l);
              break e;
            case 22:
              t.memoizedState === null && zs(t, l);
              break e;
            default:
              zs(t, l);
          }
        }
        e = e.sibling;
      }
    }
    function jL(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, jL(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && vr(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var re = null, Ye = false;
    function Ra(e, a, t) {
      for (t = t.child; t !== null; ) YL(e, a, t), t = t.sibling;
    }
    function YL(e, a, t) {
      if (fa && typeof fa.onCommitFiberUnmount == "function") try {
        fa.onCommitFiberUnmount(Bo, t);
      } catch {
      }
      switch (t.tag) {
        case 26:
          j || Re(t, a), Ra(e, a, t), t.memoizedState ? t.memoizedState.count-- : t.stateNode && !j && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          j || Re(t, a), io(t);
          var l = re, u = Ye;
          al(t.type) && (re = t.stateNode, Ye = false), Ra(e, a, t), Oh(t.stateNode, t.type, t.memoizedProps), re = l, Ye = u;
          break;
        case 5:
          j || Re(t, a), io(t);
        case 6:
          if (t.tag === 6 && io(t), l = re, u = Ye, re = null, Ra(e, a, t), re = l, Ye = u, re !== null) if (Ye) try {
            (re.nodeType === 9 ? re.body : re.nodeName === "HTML" ? re.ownerDocument.body : re).removeChild(t.stateNode), G = true;
          } catch (o) {
            Q(t, a, o);
          }
          else try {
            re.removeChild(t.stateNode), G = true;
          } catch (o) {
            Q(t, a, o);
          }
          break;
        case 18:
          re !== null && (Ye ? (e = re, Mm(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.stateNode), bu(e)) : Mm(re, t.stateNode));
          break;
        case 4:
          l = re, u = Ye, re = t.stateNode.containerInfo, Ye = true, Ra(e, a, t), re = l, Ye = u;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Wt(2, t, a), j || Wt(4, t, a), Ra(e, a, t);
          break;
        case 1:
          j || (Re(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && UL(t, a, l)), Ra(e, a, t);
          break;
        case 21:
          Ra(e, a, t);
          break;
        case 22:
          j = (l = j) || t.memoizedState !== null, Ra(e, a, t), j = l;
          break;
        case 30:
          Re(t, a), Ra(e, a, t);
          break;
        case 7:
          j || Re(t, a), Ra(e, a, t);
          break;
        default:
          Ra(e, a, t);
      }
    }
    function ZL(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          bu(e);
        } catch (t) {
          Q(a, a.return, t);
        }
      }
    }
    function QL(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
        bu(e);
      } catch (t) {
        Q(a, a.return, t);
      }
    }
    function PS(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new mm()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new mm()), a;
        default:
          throw Error(C(435, e.tag));
      }
    }
    function yf(e, a) {
      var t = PS(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var u = JS.bind(null, e, l);
          l.then(u, u);
        }
      });
    }
    function Ge(e, a, t) {
      var l = a.deletions;
      if (l !== null) for (var u = 0; u < l.length; u++) {
        var o = l[u], f = e, r = a, d = r;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (al(d.type)) {
                re = d.stateNode, Ye = false;
                break e;
              }
              break;
            case 5:
              re = d.stateNode, Ye = false;
              break e;
            case 3:
            case 4:
              re = d.stateNode.containerInfo, Ye = true;
              break e;
          }
          d = d.return;
        }
        if (re === null) throw Error(C(160));
        YL(f, r, o), re = null, Ye = false, f = o.alternate, f !== null && (f.return = null), o.return = null;
      }
      if (a.subtreeFlags & 13886) for (a = a.child; a !== null; ) KL(a, e, t), a = a.sibling;
    }
    var ka = null;
    function KL(e, a, t) {
      var l = e.alternate, u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (u & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null)) for (var o = 0; o < l.length; o++) {
            var f = l[o];
            f.ref.impl = f.nextImpl;
          }
          Ge(a, e, t), Ve(e), u & 4 && (Wt(3, e, e.return), Po(3, e), Wt(5, e, e.return));
          break;
        case 1:
          Ge(a, e, t), Ve(e), u & 512 && (j || l === null || Re(l, l.return)), u & 64 && Ae && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? a : t.concat(a))));
          break;
        case 26:
          if (o = ka, Ge(a, e, t), Ve(e), u & 512 && (j || l === null || Re(l, l.return)), u & 4) if (u = l !== null ? l.memoizedState : null, t = e.memoizedState, l === null) if (t === null) if (e.stateNode === null) if (Ae) e.stateNode = vh(e.type, e.memoizedProps, a.containerInfo, e);
          else {
            e: {
              a = e.type, t = e.memoizedProps, u = o.ownerDocument || o;
              a: switch (a) {
                case "title":
                  l = u.getElementsByTagName("title")[0], (!l || l[qo] || l[De] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = u.createElement(a), u.head.insertBefore(l, u.querySelector("head > title"))), Oe(l, a, t), l[De] = e, we(l), a = l;
                  break e;
                case "link":
                  if (o = Um("link", "href", u).get(a + (t.href || ""))) {
                    for (f = 0; f < o.length; f++) if (l = o[f], l.getAttribute("href") === (t.href == null || t.href === "" ? null : t.href) && l.getAttribute("rel") === (t.rel == null ? null : t.rel) && l.getAttribute("title") === (t.title == null ? null : t.title) && l.getAttribute("crossorigin") === (t.crossOrigin == null ? null : t.crossOrigin)) {
                      o.splice(f, 1);
                      break a;
                    }
                  }
                  l = u.createElement(a), Oe(l, a, t), u.head.appendChild(l);
                  break;
                case "meta":
                  if (o = Um("meta", "content", u).get(a + (t.content || ""))) {
                    for (f = 0; f < o.length; f++) if (l = o[f], l.getAttribute("content") === (t.content == null ? null : "" + t.content) && l.getAttribute("name") === (t.name == null ? null : t.name) && l.getAttribute("property") === (t.property == null ? null : t.property) && l.getAttribute("http-equiv") === (t.httpEquiv == null ? null : t.httpEquiv) && l.getAttribute("charset") === (t.charSet == null ? null : t.charSet)) {
                      o.splice(f, 1);
                      break a;
                    }
                  }
                  l = u.createElement(a), Oe(l, a, t), u.head.appendChild(l);
                  break;
                default:
                  throw Error(C(468, a));
              }
              l[De] = e, we(l), a = l;
            }
            e.stateNode = a;
          }
          else Ae || $s(o, e.type, e.stateNode);
          else e.stateNode = zm(o, t, e.memoizedProps);
          else u !== t ? (u === null ? (a = l.stateNode, a === null || j || a.parentNode.removeChild(a)) : u.count--, t === null ? Ae || $s(o, e.type, e.stateNode) : zm(o, t, e.memoizedProps)) : t === null && e.stateNode !== null && Od(e, e.memoizedProps, l.memoizedProps);
          break;
        case 27:
          Ge(a, e, t), Ve(e), u & 512 && (j || l === null || Re(l, l.return)), l !== null && u & 4 && Od(e, e.memoizedProps, l.memoizedProps);
          break;
        case 5:
          if (o = Na, Na = false, Ge(a, e, t), Na = o, Ve(e), u & 512 && (j || l === null || Re(l, l.return)), e.flags & 32) {
            a = e.stateNode;
            try {
              pu(a, ""), G = true;
            } catch (c) {
              Q(e, e.return, c);
            }
          }
          u & 4 && e.stateNode != null && (a = e.memoizedProps, Od(e, a, l !== null ? l.memoizedProps : a)), u & 1024 && (zd = true);
          break;
        case 6:
          if (Ge(a, e, t), Ve(e), u & 4) {
            if (e.stateNode === null) throw Error(C(162));
            a = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = a, G = true;
            } catch (c) {
              Q(e, e.return, c);
            }
          }
          break;
        case 3:
          if (G = false, Gf = null, o = ka, ka = wo(a.containerInfo), Ge(a, e, t), ka = o, Ve(e), u & 4 && l !== null && l.memoizedState.isDehydrated) try {
            bu(a.containerInfo);
          } catch (c) {
            Q(e, e.return, c);
          }
          zd && (zd = false, JL(e)), G = false;
          break;
        case 4:
          u = Na, Na = Ae, l = Cc(), o = ka, ka = wo(e.stateNode.containerInfo), Ge(a, e, t), Ve(e), ka = o, G && eo && (mr = true), G = l, Na = u;
          break;
        case 12:
          Ge(a, e, t), Ve(e);
          break;
        case 31:
          Ge(a, e, t), Ve(e), u & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, yf(e, a)));
          break;
        case 13:
          Ge(a, e, t), Ve(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (zr = oa()), u & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, yf(e, a)));
          break;
        case 22:
          o = e.memoizedState !== null, f = l !== null && l.memoizedState !== null;
          var r = Ae, d = j, s = Na;
          Ae = r || o, Na = s || o, j = d || f, Ge(a, e, t), j = d, Na = s, Ae = r, Ve(e), u & 8192 && (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, !o || l === null || f || Ae || j || (a = f || j, t = Ae, l = j, Ae = o || Ae, j = a, Rt(e, 2), Ae = t, j = l), !o && Na || qs(e, o)), u & 4 && (a = e.updateQueue, a !== null && (t = a.retryQueue, t !== null && (a.retryQueue = null, yf(e, t))));
          break;
        case 19:
          Ge(a, e, t), Ve(e), u & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, yf(e, a)));
          break;
        case 30:
          u & 512 && (j || l === null || Re(l, l.return)), u = Cc(), o = eo, f = (t & 335544064) === t, r = e.memoizedProps, eo = f && gt(r.default, r.update) !== "none", Ge(a, e, t), Ve(e), f && l !== null && G && (e.flags |= 4), eo = o, G = u;
          break;
        case 21:
          break;
        case 7:
          u & 512 && (j || l === null || Re(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
        default:
          Ge(a, e, t), Ve(e);
      }
    }
    function Ve(e) {
      var a = e.flags;
      if (a & 2) {
        try {
          for (var t, l = e.return; l !== null; ) {
            if (HL(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          l = null;
          for (var u = e.return; u !== null; ) {
            if (Nn(u)) {
              var o = u.stateNode;
              l === null ? l = [o] : l.push(o);
            }
            if (Pn(u)) break;
            u = u.return;
          }
          var f = l;
          if (t == null) throw Error(C(160));
          switch (t.tag) {
            case 27:
              var r = t.stateNode, d = qd(e);
              ir(e, d, r, f);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (pu(s, ""), t.flags &= -33);
              var c = qd(e);
              ir(e, c, s, f);
              break;
            case 3:
            case 4:
              var L = t.stateNode.containerInfo, n = qd(e);
              Rs(e, n, L, f);
              break;
            default:
              throw Error(C(161));
          }
        } catch (p) {
          Q(e, e.return, p);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function JL(e) {
      if (e.subtreeFlags & 1024) for (e = e.child; e !== null; ) {
        var a = e;
        JL(a), a.tag === 5 && a.flags & 1024 && (a = a.stateNode, vu = true, a.reset(), vu = false), e = e.sibling;
      }
    }
    function Nl(e, a) {
      if (a.subtreeFlags & 9270) for (a = a.child; a !== null; ) WL(a, e), a = a.sibling;
      else GL(a, false);
    }
    function WL(e, a) {
      var t = e.alternate;
      if (t === null) Ds(e, false);
      else switch (e.tag) {
        case 3:
          if (Os = _a = false, cm(), Nl(a, e), !_a && !mr) {
            if (e = Va, e !== null) for (var l = 0; l < e.length; l += 3) {
              t = e[l];
              var u = e[l + 1];
              Ah(t, e[l + 2]), t = t.ownerDocument.documentElement, t !== null && t.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(" + u + ")" });
            }
            e = a.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(root)" }), e.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition" })), Os = true;
          }
          Va = null;
          break;
        case 5:
          Nl(a, e);
          break;
        case 4:
          l = _a, _a = false, Nl(a, e), _a && (mr = true), _a = l;
          break;
        case 22:
          e.memoizedState === null && (t.memoizedState !== null ? Ds(e, false) : Nl(a, e));
          break;
        case 30:
          l = _a, u = cm(), _a = false, Nl(a, e), _a && (e.flags |= 4);
          var o = e.memoizedProps, f = e.stateNode;
          a = ct(o, f), f = ct(t.memoizedProps, f);
          var r = gt(o.default, o.update);
          r === "none" ? a = false : (o = t.memoizedState, t.memoizedState = null, t = e.child, Qe = 0, a = _n(e, t, a, f, r, o, true), Qe !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && a ? (xu(e, e.memoizedProps.onUpdate), Va = u) : u !== null && (u.push.apply(u, Va), Va = u), _a = (e.flags & 32) !== 0 ? true : l;
          break;
        default:
          Nl(a, e);
      }
    }
    function Fa(e, a) {
      if (a.subtreeFlags & 8772) for (a = a.child; a !== null; ) VL(e, a.alternate, a), a = a.sibling;
    }
    function Rt(e, a) {
      for (e = e.child; e !== null; ) {
        var t = e, l = a;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Wt(4, t, t.return), Rt(t, l);
            break;
          case 1:
            Re(t, t.return);
            var u = t.stateNode;
            typeof u.componentWillUnmount == "function" && UL(t, t.return, u), Rt(t, l);
            break;
          case 27:
            (l & 2) !== 0 && Oh(t.stateNode, t.type, t.memoizedProps);
          case 5:
            Re(t, t.return), t.tag !== 5 && t.tag !== 27 || io(t), Rt(t, l);
            break;
          case 6:
            io(t);
            break;
          case 26:
            Re(t, t.return), u = t.stateNode, t.memoizedState !== null || u === null || j || u.parentNode.removeChild(u), Rt(t, l);
            break;
          case 22:
            t.memoizedState === null && Rt(t, l);
            break;
          case 30:
            Re(t, t.return), Rt(t, l);
            break;
          case 7:
            Re(t, t.return);
          default:
            Rt(t, l);
        }
        e = e.sibling;
      }
    }
    function Da(e, a, t) {
      for (t = (a.subtreeFlags & 8772) !== 0 ? t : t & -2, a = a.child; a !== null; ) {
        var l = a.alternate, u = e, o = a, f = o.flags, r = (t & 1) !== 0;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            Da(u, o, t), Po(4, o);
            break;
          case 1:
            if (Da(u, o, t), l = o, u = l.stateNode, typeof u.componentDidMount == "function") try {
              u.componentDidMount();
            } catch (c) {
              Q(l, l.return, c);
            }
            if (l = o, u = l.updateQueue, u !== null) {
              var d = l.stateNode;
              try {
                var s = u.shared.hiddenCallbacks;
                if (s !== null) for (u.shared.hiddenCallbacks = null, u = 0; u < s.length; u++) Xp(s[u], d);
              } catch (c) {
                Q(l, l.return, c);
              }
            }
            r && f & 64 && zL(o), Ga(o, o.return);
            break;
          case 27:
            (t & 2) !== 0 && PL(o);
          case 5:
            o.tag !== 5 && o.tag !== 27 || nm(o), Da(u, o, t), r && l === null && f & 4 && Ms(o), Ga(o, o.return);
            break;
          case 6:
            nm(o);
            break;
          case 26:
            d = o.stateNode, o.memoizedState !== null || d === null || Ae || $s(wo(d.ownerDocument), o.type, d), Da(u, o, t), r && l === null && f & 4 && Ms(o), Ga(o, o.return);
            break;
          case 12:
            Da(u, o, t);
            break;
          case 31:
            Da(u, o, t), r && f & 4 && ZL(u, o);
            break;
          case 13:
            Da(u, o, t), r && f & 4 && QL(u, o);
            break;
          case 22:
            o.memoizedState === null && Da(u, o, t), Ga(o, o.return);
            break;
          case 30:
            Da(u, o, t), Ga(o, o.return);
            break;
          case 7:
            Ga(o, o.return);
          default:
            Da(u, o, t);
        }
        a = a.sibling;
      }
    }
    function Fn(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && Uo(t));
    }
    function Gn(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && Uo(e));
    }
    function La(e, a, t, l) {
      var u = (t & 335544064) === t;
      if (a.subtreeFlags & (u ? 10262 : 10256)) for (a = a.child; a !== null; ) $L(e, a, t, l), a = a.sibling;
      else u && FL(a);
    }
    function $L(e, a, t, l) {
      var u = (t & 335544064) === t;
      u && a.alternate === null && a.return !== null && a.return.alternate !== null && Pf(a);
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          La(e, a, t, l), o & 2048 && Po(9, a);
          break;
        case 1:
          La(e, a, t, l);
          break;
        case 3:
          La(e, a, t, l), u && Os && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, a.alternate !== null && (o = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== o && (a.refCount++, o != null && Uo(o)));
          break;
        case 12:
          if (o & 2048) {
            La(e, a, t, l), o = a.stateNode;
            try {
              var f = a.memoizedProps, r = f.id, d = f.onPostCommit;
              typeof d == "function" && d(r, a.alternate === null ? "mount" : "update", o.passiveEffectDuration, -0);
            } catch (s) {
              Q(a, a.return, s);
            }
          } else La(e, a, t, l);
          break;
        case 31:
          La(e, a, t, l);
          break;
        case 13:
          La(e, a, t, l);
          break;
        case 23:
          break;
        case 22:
          f = a.stateNode, r = a.alternate, a.memoizedState !== null ? (u && r !== null && r.memoizedState === null && Pf(r), f._visibility & 2 ? La(e, a, t, l) : co(e, a)) : (u && r !== null && r.memoizedState !== null && Pf(a), f._visibility & 2 ? La(e, a, t, l) : (f._visibility |= 2, Fl(e, a, t, l, (a.subtreeFlags & 10256) !== 0 || false))), o & 2048 && Fn(r, a);
          break;
        case 24:
          La(e, a, t, l), o & 2048 && Gn(a.alternate, a);
          break;
        case 30:
          u && (o = a.alternate, o !== null && (Ja(o.child, true), Ja(a.child, true))), La(e, a, t, l);
          break;
        default:
          La(e, a, t, l);
      }
    }
    function Fl(e, a, t, l, u) {
      for (u = u && ((a.subtreeFlags & 10256) !== 0 || false), a = a.child; a !== null; ) {
        var o = e, f = a, r = t, d = l, s = f.flags;
        switch (f.tag) {
          case 0:
          case 11:
          case 15:
            Fl(o, f, r, d, u), Po(8, f);
            break;
          case 23:
            break;
          case 22:
            var c = f.stateNode;
            f.memoizedState !== null ? c._visibility & 2 ? Fl(o, f, r, d, u) : co(o, f) : (c._visibility |= 2, Fl(o, f, r, d, u)), u && s & 2048 && Fn(f.alternate, f);
            break;
          case 24:
            Fl(o, f, r, d, u), u && s & 2048 && Gn(f.alternate, f);
            break;
          default:
            Fl(o, f, r, d, u);
        }
        a = a.sibling;
      }
    }
    function co(e, a) {
      if (a.subtreeFlags & 10256) for (a = a.child; a !== null; ) {
        var t = e, l = a, u = l.flags;
        switch (l.tag) {
          case 22:
            co(t, l), u & 2048 && Fn(l.alternate, l);
            break;
          case 24:
            co(t, l), u & 2048 && Gn(l.alternate, l);
            break;
          default:
            co(t, l);
        }
        a = a.sibling;
      }
    }
    var nl = 8192;
    function rl(e, a, t) {
      if (e.subtreeFlags & nl) for (e = e.child; e !== null; ) eh(e, a, t), e = e.sibling;
    }
    function eh(e, a, t) {
      switch (e.tag) {
        case 26:
          rl(e, a, t), e.flags & nl && (e.memoizedState !== null ? GI(t, ka, e.memoizedState, e.memoizedProps) : (e = e.stateNode, (a & 335544128) === a && Pm(t, e)));
          break;
        case 5:
          rl(e, a, t), e.flags & nl && (e = e.stateNode, (a & 335544128) === a && Pm(t, e));
          break;
        case 3:
        case 4:
          var l = ka;
          ka = wo(e.stateNode.containerInfo), rl(e, a, t), ka = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = nl, nl = 16777216, rl(e, a, t), nl = l) : rl(e, a, t));
          break;
        case 30:
          if ((e.flags & nl) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
            var u = e.stateNode;
            u.paired = null, la === null && (la = /* @__PURE__ */ new Map()), la.set(l, u);
          }
          rl(e, a, t);
          break;
        default:
          rl(e, a, t);
      }
    }
    function ah(e) {
      var a = e.alternate;
      if (a !== null && (e = a.child, e !== null)) {
        a.child = null;
        do
          a = e.sibling, e.sibling = null, e = a;
        while (e !== null);
      }
    }
    function Yu(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null) for (var t = 0; t < a.length; t++) {
          var l = a[t];
          Te = l, lh(l, e);
        }
        ah(e);
      }
      if (e.subtreeFlags & 10256) for (e = e.child; e !== null; ) th(e), e = e.sibling;
    }
    function th(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Yu(e), e.flags & 2048 && Wt(9, e, e.return);
          break;
        case 3:
          Yu(e);
          break;
        case 12:
          Yu(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, Nf(e)) : Yu(e);
          break;
        default:
          Yu(e);
      }
    }
    function Nf(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null) for (var t = 0; t < a.length; t++) {
          var l = a[t];
          Te = l, lh(l, e);
        }
        ah(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            Wt(8, a, a.return), Nf(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, Nf(a));
            break;
          default:
            Nf(a);
        }
        e = e.sibling;
      }
    }
    function lh(e, a) {
      for (; Te !== null; ) {
        var t = Te;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Wt(8, t, a);
            break;
          case 23:
          case 22:
            if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
              var l = t.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            Uo(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, Te = l;
        else e: for (t = e; Te !== null; ) {
          l = Te;
          var u = l.sibling, o = l.return;
          if (jL(l), l === t) {
            Te = null;
            break e;
          }
          if (u !== null) {
            u.return = o, Te = u;
            break e;
          }
          Te = o;
        }
      }
    }
    var NS = { getCacheForType: function(e) {
      var a = ke(he), t = a.data.get(e);
      return t === void 0 && (t = e(), a.data.set(e, t)), t;
    }, cacheSignal: function() {
      return ke(he).controller.signal;
    } }, _S = typeof WeakMap == "function" ? WeakMap : Map, V = 0, $ = null, N = null, F = 0, Y = 0, ea = null, zt = false, Ru = false, Vn = false, ht = 0, ce = 0, $t = 0, xl = 0, pr = 0, ua = 0, hu = 0, mo = null, Ze = null, Us = false, zr = 0, uh = 0, Lr = 1 / 0, hr = null, Xt = null, se = 0, Ea = null, Al = null, Ka = 0, Hs = 0, Ps = null, oh = null, su = null, nu = null, iu = null, po = 0, _f = null;
    function da() {
      return (V & 2) !== 0 && F !== 0 ? F & -F : B.T !== null ? jn() : sp();
    }
    function fh() {
      if (ua === 0) if ((F & 536870912) === 0 || H) {
        var e = df;
        df <<= 1, (df & 3932160) === 0 && (df = 262144), ua = e;
      } else ua = 536870912;
      return e = qe.current, e !== null && (e.flags |= 32), ua;
    }
    function xu(e, a) {
      if (a != null) {
        var t = e.stateNode, l = t.ref;
        l === null && (l = t.ref = wh(ct(e.memoizedProps, t))), nu === null && (nu = []), nu.push(a.bind(null, l));
      }
    }
    function Je(e, a, t) {
      (e === $ && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (gu(e, 0), Ut(e, F, ua, false)), Oo(e, t), ((V & 2) === 0 || e !== $) && (e === $ && ((V & 2) === 0 && (xl |= t), ce === 4 && Ut(e, F, ua, false)), $a(e));
    }
    function rh(e, a, t) {
      if ((V & 6) !== 0) throw Error(C(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Eo(e, a), u = l ? VS(e, a) : Ud(e, a, true), o = l;
      do {
        if (u === 0) {
          Ru && !l && Ut(e, a, 0, false);
          break;
        } else {
          if (t = e.current.alternate, o && !FS(t)) {
            u = Ud(e, a, false), o = false;
            continue;
          }
          if (u === 2) {
            if (o = a, e.errorRecoveryDisabledLanes & o) var f = 0;
            else f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
            if (f !== 0) {
              a = f;
              e: {
                var r = e;
                u = mo;
                var d = r.current.memoizedState.isDehydrated;
                if (d && (gu(r, f).flags |= 256), f = Ud(r, f, false), f !== 2 && f !== 6) {
                  if (Vn && !d) {
                    r.errorRecoveryDisabledLanes |= o, xl |= o, u = 4;
                    break e;
                  }
                  o = Ze, Ze = u, o !== null && (Ze === null ? Ze = o : Ze.push.apply(Ze, o));
                }
                u = f;
              }
              if (o = false, u !== 2) continue;
            }
          }
          if (u === 1) {
            gu(e, 0), Ut(e, a, 0, true);
            break;
          }
          e: {
            switch (l = e, o = u, o) {
              case 0:
              case 1:
                throw Error(C(345));
              case 4:
                if ((a & 4194048) !== a && (a & 62914560) !== a) break;
              case 6:
                Ut(l, a, ua, !zt);
                break e;
              case 2:
                Ze = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(C(329));
            }
            if ((a & 62914560) === a && (u = zr + 300 - oa(), 10 < u)) {
              if (Ut(l, a, ua, !zt), yr(l, 0, true) !== 0) break e;
              Ka = a, l.timeoutHandle = Zn(pm.bind(null, l, t, Ze, hr, Us, a, ua, xl, hu, zt, o, "Throttled", -0, 0), u);
              break e;
            }
            pm(l, t, Ze, hr, Us, a, ua, xl, hu, zt, o, null, -0, 0);
          }
        }
        break;
      } while (true);
      $a(e);
    }
    function pm(e, a, t, l, u, o, f, r, d, s, c, L, n, p) {
      e.timeoutHandle = -1;
      var g = a.subtreeFlags, y = (o & 335544064) === o;
      if (L = null, (y || g & 8192 || (g & 16785408) === 16785408) && (L = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: ja }, la = null, eh(a, o, L), y && (g = L, y = e.containerInfo, y = (y.nodeType === 9 ? y : y.ownerDocument).__reactViewTransition, y != null && (g.count++, g.waitingForViewTransition = true, g = Mo.bind(g), y.finished.then(g, g))), g = (o & 62914560) === o ? zr - oa() : (o & 4194048) === o ? uh - oa() : 0, g = VI(L, g), g !== null)) {
        Ka = o, e.cancelPendingCommit = g(hm.bind(null, e, a, o, t, l, u, f, r, d, s, c, L, null, n, p)), Ut(e, o, f, !s);
        return;
      }
      hm(e, a, o, t, l, u, f, r, d, s, c, L);
    }
    function FS(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null))) for (var l = 0; l < t.length; l++) {
          var u = t[l], o = u.getSnapshot;
          u = u.value;
          try {
            if (!sa(o(), u)) return false;
          } catch {
            return false;
          }
        }
        if (t = a.child, a.subtreeFlags & 16384 && t !== null) t.return = a, a = t;
        else {
          if (a === e) break;
          for (; a.sibling === null; ) {
            if (a.return === null || a.return === e) return true;
            a = a.return;
          }
          a.sibling.return = a.return, a = a.sibling;
        }
      }
      return true;
    }
    function Ut(e, a, t, l) {
      a = up(e, a), a &= ~pr, a &= ~xl, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var u = a; 0 < u; ) {
        var o = 31 - ra(u), f = 1 << o;
        l[o] = -1, u &= ~f;
      }
      t !== 0 && fp(e, t, a);
    }
    function Ur() {
      return (V & 6) === 0 ? (No(0, false), false) : true;
    }
    function Xn() {
      if (N !== null) {
        if (Y === 0) var e = N.return;
        else e = N, dt = Dl = null, Mn(e), fu = null, Io = 0, e = N;
        for (; e !== null; ) qL(e.alternate, e), e = e.return;
        N = null;
      }
    }
    function gu(e, a) {
      var t = e.timeoutHandle;
      return t !== -1 && (e.timeoutHandle = -1, nI(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Ka = 0, Xn(), $ = e, N = t = st(e.current, null), F = a, Y = 0, ea = null, zt = false, Ru = Eo(e, a), Vn = false, hu = ua = pr = xl = $t = ce = 0, Ze = mo = null, Us = false, ht = up(e, a), wr(), t;
    }
    function dh(e, a) {
      q = null, B.H = dr, a === wu || a === Dr ? (a = _c(), Y = 3) : a === Sn ? (a = _c(), Y = 4) : Y = a === zn ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, ea = a, N === null && (ce = 1, sr(e, Sa(a, e.current)));
    }
    function sh() {
      var e = qe.current;
      return e === null ? true : (F & 4194048) === F ? Ne === null : (F & 62914560) === F || (F & 536870912) !== 0 ? e === Ne : false;
    }
    function nh() {
      var e = B.H;
      return B.H = dr, e === null ? dr : e;
    }
    function ih() {
      var e = B.A;
      return B.A = NS, e;
    }
    function xr() {
      ce = 4, zt || (F & 4194048) !== F && qe.current !== null || (Ru = true), ($t & 134217727) === 0 && (xl & 134217727) === 0 || $ === null || Ut($, F, ua, false);
    }
    function Ud(e, a, t) {
      var l = V;
      V |= 2;
      var u = nh(), o = ih();
      ($ !== e || F !== a) && (hr = null, gu(e, a)), a = false;
      var f = ce;
      e: do
        try {
          if (Y !== 0 && N !== null) {
            var r = N, d = ea;
            switch (Y) {
              case 8:
                Xn(), f = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                qe.current === null && (a = true);
                var s = Y;
                if (Y = 0, ea = null, au(e, r, d, s), t && Ru) {
                  f = 0;
                  break e;
                }
                break;
              default:
                s = Y, Y = 0, ea = null, au(e, r, d, s);
            }
          }
          GS(), f = ce;
          break;
        } catch (c) {
          dh(e, c);
        }
      while (true);
      return a && e.shellSuspendCounter++, dt = Dl = null, V = l, B.H = u, B.A = o, N === null && ($ = null, F = 0, wr()), f;
    }
    function GS() {
      for (; N !== null; ) ch(N);
    }
    function VS(e, a) {
      var t = V;
      V |= 2;
      var l = nh(), u = ih();
      $ !== e || F !== a ? (hr = null, Lr = oa() + 500, gu(e, a)) : Ru = Eo(e, a);
      e: do
        try {
          if (Y !== 0 && N !== null) {
            a = N;
            var o = ea;
            a: switch (Y) {
              case 1:
                Y = 0, ea = null, au(e, a, o, 1);
                break;
              case 2:
              case 9:
                if (Nc(o)) {
                  Y = 0, ea = null, Lm(a);
                  break;
                }
                a = function() {
                  Y !== 2 && Y !== 9 || $ !== e || (Y = 7), $a(e);
                }, o.then(a, a);
                break e;
              case 3:
                Y = 7;
                break e;
              case 4:
                Y = 5;
                break e;
              case 7:
                Nc(o) ? (Y = 0, ea = null, Lm(a)) : (Y = 0, ea = null, au(e, a, o, 7));
                break;
              case 5:
                var f = null;
                switch (N.tag) {
                  case 26:
                    f = N.memoizedState;
                  case 5:
                  case 27:
                    var r = N;
                    if (f ? Uh(f) : r.stateNode.complete) {
                      Y = 0, ea = null;
                      var d = r.sibling;
                      if (d !== null) N = d;
                      else {
                        var s = r.return;
                        s !== null ? (N = s, Hr(s)) : N = null;
                      }
                      break a;
                    }
                }
                Y = 0, ea = null, au(e, a, o, 5);
                break;
              case 6:
                Y = 0, ea = null, au(e, a, o, 6);
                break;
              case 8:
                Xn(), ce = 6;
                break e;
              default:
                throw Error(C(462));
            }
          }
          XS();
          break;
        } catch (c) {
          dh(e, c);
        }
      while (true);
      return dt = Dl = null, B.H = l, B.A = u, V = t, N !== null ? 0 : ($ = null, F = 0, wr(), ce);
    }
    function XS() {
      for (; N !== null && !dC(); ) ch(N);
    }
    function ch(e) {
      var a = OL(e.alternate, e, ht);
      e.memoizedProps = e.pendingProps, a === null ? Hr(e) : N = a;
    }
    function Lm(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = lm(t, a, a.pendingProps, a.type, void 0, F);
          break;
        case 11:
          a = lm(t, a, a.pendingProps, a.type.render, a.ref, F);
          break;
        case 5:
          Mn(a);
          var l = a;
          l === Me && (H ? (ar(l), l.tag === 5 && l.stateNode != null && (ue = l.stateNode)) : (ar(l), H = true));
        default:
          qL(t, a), a = N = zp(a, ht), a = OL(t, a, ht);
      }
      e.memoizedProps = e.pendingProps, a === null ? Hr(e) : N = a;
    }
    function au(e, a, t, l) {
      dt = Dl = null, Mn(a), fu = null, Io = 0;
      var u = a.return;
      try {
        if (BS(e, u, a, t, F)) {
          ce = 1, sr(e, Sa(t, e.current)), N = null;
          return;
        }
      } catch (o) {
        if (u !== null) throw N = u, o;
        ce = 1, sr(e, Sa(t, e.current)), N = null;
        return;
      }
      a.flags & 32768 ? (H || l === 1 ? e = true : Ru || (F & 536870912) !== 0 ? e = false : (zt = e = true, (l === 2 || l === 9 || l === 3 || l === 6) && (l = qe.current, l !== null && l.tag === 13 && (l.flags |= 16384))), mh(a, e)) : Hr(a);
    }
    function Hr(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          mh(a, zt);
          return;
        }
        e = a.return;
        var t = zS(a.alternate, a, ht);
        if (t !== null) {
          N = t;
          return;
        }
        if (a = a.sibling, a !== null) {
          N = a;
          return;
        }
        N = a = e;
      } while (a !== null);
      ce === 0 && (ce = 5);
    }
    function mh(e, a) {
      do {
        var t = US(e.alternate, e);
        if (t !== null) {
          t.flags &= 32767, N = t;
          return;
        }
        if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !a && (e = e.sibling, e !== null)) {
          N = e;
          return;
        }
        N = e = t;
      } while (e !== null);
      ce = 6, N = null;
    }
    function hm(e, a, t, l, u, o, f, r, d, s, c, L) {
      e.cancelPendingCommit = null;
      do
        Pr();
      while (se !== 0);
      if ((V & 6) !== 0) throw Error(C(327));
      if (a !== null) {
        if (a === e.current) throw Error(C(177));
        e === $ && (N = $ = null, F = 0), Al = a, Ea = e, Ka = t, Ps = u, oh = l, jS(e, a, t, f, r, d, L);
      }
    }
    function jS(e, a, t, l, u, o, f) {
      var r = a.lanes | a.childLanes;
      if (Hs = r, r |= pn, gC(e, t, r, l, u, o), nu = null, (t & 335544064) === t ? (iu = SS(e), l = 10262) : (iu = null, l = 10256), (a.subtreeFlags & l) !== 0 || (a.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, WS(Kf, function() {
        return Gs(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), cr = false, l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
        l = B.T, B.T = null, u = X.p, X.p = 2, o = V, V |= 4;
        try {
          HS(e, a, t);
        } finally {
          V = o, X.p = u, B.T = l;
        }
      }
      se = 1, cr ? su = hI(f, e.containerInfo, iu, Ns, _s, ZS, Fs, Gs, YS, null, null) : (Ns(), _s(), Fs());
    }
    function YS(e) {
      if (se !== 0) {
        var a = Ea.onRecoverableError;
        a(e, { componentStack: null });
      }
    }
    function ZS() {
      se === 3 && (se = 0, WL(Al, Ea), se = 4);
    }
    function Ns() {
      if (se === 1) {
        se = 0;
        var e = Ea, a = Al, t = Ka, l = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || l) {
          l = B.T, B.T = null;
          var u = X.p;
          X.p = 2;
          var o = V;
          V |= 4;
          try {
            eo = mr = false, KL(a, e, t), t = Ys;
            var f = Mp(e.containerInfo), r = t.focusedElem, d = t.selectionRange;
            if (f !== r && r && r.ownerDocument && wp(r.ownerDocument.documentElement, r)) {
              if (d !== null && mn(r)) {
                var s = d.start, c = d.end;
                if (c === void 0 && (c = s), "selectionStart" in r) r.selectionStart = s, r.selectionEnd = Math.min(c, r.value.length);
                else {
                  var L = r.ownerDocument || document, n = L && L.defaultView || window;
                  if (n.getSelection) {
                    var p = n.getSelection(), g = r.textContent.length, y = Math.min(d.start, g), b = d.end === void 0 ? y : Math.min(d.end, g);
                    !p.extend && y > b && (f = b, b = y, y = f);
                    var m = Bc(r, y), i = Bc(r, b);
                    if (m && i && (p.rangeCount !== 1 || p.anchorNode !== m.node || p.anchorOffset !== m.offset || p.focusNode !== i.node || p.focusOffset !== i.offset)) {
                      var h = L.createRange();
                      h.setStart(m.node, m.offset), p.removeAllRanges(), y > b ? (p.addRange(h), p.extend(i.node, i.offset)) : (h.setEnd(i.node, i.offset), p.addRange(h));
                    }
                  }
                }
              }
              for (L = [], p = r; p = p.parentNode; ) p.nodeType === 1 && L.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (typeof r.focus == "function" && r.focus(), r = 0; r < L.length; r++) {
                var x = L[r];
                x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
              }
            }
            vu = !!js, Ys = js = null;
          } finally {
            V = o, X.p = u, B.T = l;
          }
        }
        e.current = a, se = 2;
      }
    }
    function _s() {
      if (se === 2) {
        se = 0;
        var e = Ea, a = Al, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = B.T, B.T = null;
          var l = X.p;
          X.p = 2;
          var u = V;
          V |= 4;
          try {
            VL(e, a.alternate, a);
          } finally {
            V = u, X.p = l, B.T = t;
          }
        }
        se = 3;
      }
    }
    function Fs() {
      if (se === 4 || se === 3) {
        se = 0;
        var e = su;
        su = null, sC();
        var a = Ea, t = Al, l = Ka, u = oh, o = (l & 335544064) === l ? 10262 : 10256;
        if ((t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? se = 5 : (se = 0, Al = Ea = null, ph(a, a.pendingLanes)), o = a.pendingLanes, o === 0 && (Xt = null), fn(l), t = t.stateNode, fa && typeof fa.onCommitFiberRoot == "function") try {
          fa.onCommitFiberRoot(Bo, t, void 0, (t.current.flags & 128) === 128);
        } catch {
        }
        if (u !== null) {
          t = B.T, o = X.p, X.p = 2, B.T = null;
          try {
            for (var f = a.onRecoverableError, r = 0; r < u.length; r++) {
              var d = u[r];
              f(d.value, { componentStack: d.stack });
            }
          } finally {
            B.T = t, X.p = o;
          }
        }
        if (u = nu, f = iu, iu = null, u !== null && (nu = null, f === null && (f = []), e !== null)) for (d = 0; d < u.length; d++) t = (0, u[d])(f), t !== void 0 && e.finished.finally(t);
        (Ka & 3) !== 0 && Pr(), $a(a), o = a.pendingLanes, (l & 261930) !== 0 && (o & 42) !== 0 ? a === _f ? po++ : (po = 0, _f = a) : (po = 0, _f = null), No(0, false);
      }
    }
    function ph(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, Uo(a)));
    }
    function Pr() {
      return su !== null && (su.skipTransition(), su = null), Ns(), _s(), Fs(), Gs();
    }
    function Gs() {
      if (se !== 5) return false;
      var e = Ea, a = Hs;
      Hs = 0;
      var t = fn(Ka), l = B.T, u = X.p;
      try {
        X.p = 32 > t ? 32 : t, B.T = null, t = Ps, Ps = null;
        var o = Ea, f = Ka;
        if (se = 0, Al = Ea = null, Ka = 0, (V & 6) !== 0) throw Error(C(331));
        var r = V;
        if (V |= 4, th(o.current), $L(o, o.current, f, t), V = r, No(0, false), fa && typeof fa.onPostCommitFiberRoot == "function") try {
          fa.onPostCommitFiberRoot(Bo, o);
        } catch {
        }
        return true;
      } finally {
        X.p = u, B.T = l, ph(e, a);
      }
    }
    function xm(e, a, t) {
      a = Sa(t, a), a = ys(e.stateNode, a, 2), e = Ft(e, a, 2), e !== null && (Oo(e, 2), $a(e));
    }
    function Q(e, a, t) {
      if (e.tag === 3) xm(e, e, t);
      else for (; a !== null; ) {
        if (a.tag === 3) {
          xm(a, e, t);
          break;
        } else if (a.tag === 1) {
          var l = a.stateNode;
          if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Xt === null || !Xt.has(l))) {
            e = Sa(t, e), t = RL(2), l = Ft(a, t, 2), l !== null && (DL(t, l, a, e), Oo(l, 2), $a(l));
            break;
          }
        }
        a = a.return;
      }
    }
    function Hd(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new _S();
        var u = /* @__PURE__ */ new Set();
        l.set(a, u);
      } else u = l.get(a), u === void 0 && (u = /* @__PURE__ */ new Set(), l.set(a, u));
      u.has(t) || (Vn = true, u.add(t), e = QS.bind(null, e, a, t), a.then(e, e));
    }
    function QS(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, $ === e && (F & t) === t && ((ce === 4 || ce === 3 && (F & 62914560) === F && 300 > oa() - zr) && (V & 2) === 0 ? gu(e, 0) : pr |= t, hu === F && (hu = 0)), $a(e);
    }
    function Lh(e, a) {
      a === 0 && (a = op()), e = Rl(e, a), e !== null && (Oo(e, a), $a(e));
    }
    function KS(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Lh(e, t);
    }
    function JS(e, a) {
      var t = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var l = e.stateNode, u = e.memoizedState;
          u !== null && (t = u.retryLane);
          break;
        case 19:
          l = e.stateNode;
          break;
        case 22:
          l = e.stateNode._retryCache;
          break;
        default:
          throw Error(C(314));
      }
      l !== null && l.delete(a), Lh(e, t);
    }
    function WS(e, a) {
      return un(e, a);
    }
    var Cu = null, Gl = null, Vs = false, gr = false, Pd = false, Ht = 0;
    function $a(e) {
      e !== Gl && e.next === null && (Gl === null ? Cu = Gl = e : Gl = Gl.next = e), gr = true, Vs || (Vs = true, eI());
    }
    function No(e, a) {
      if (!Pd && gr) {
        Pd = true;
        do
          for (var t = false, l = Cu; l !== null; ) {
            if (!a) if (e !== 0) {
              var u = l.pendingLanes;
              if (u === 0) var o = 0;
              else {
                var f = l.suspendedLanes, r = l.pingedLanes;
                o = (1 << 31 - ra(42 | e) + 1) - 1, o &= u & ~(f & ~r), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
              }
              o !== 0 && (t = true, gm(l, o));
            } else o = F, o = yr(l, l === $ ? o : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (o & 3) === 0 || Eo(l, o) || (t = true, gm(l, o));
            l = l.next;
          }
        while (t);
        Pd = false;
      }
    }
    function $S() {
      hh();
    }
    function hh() {
      gr = Vs = false;
      var e = 0;
      Ht !== 0 && sI() && (e = Ht);
      for (var a = oa(), t = null, l = Cu; l !== null; ) {
        var u = l.next, o = xh(l, a);
        o === 0 ? (l.next = null, t === null ? Cu = u : t.next = u, u === null && (Gl = t)) : (t = l, (e !== 0 || (o & 3) !== 0) && (gr = true)), l = u;
      }
      se !== 0 && se !== 5 || No(e, false), Ht !== 0 && (Ht = 0);
    }
    function xh(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, u = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
        var f = 31 - ra(o), r = 1 << f, d = u[f];
        d === -1 ? ((r & t) === 0 || (r & l) !== 0) && (u[f] = xC(r, a)) : d <= a && (e.expiredLanes |= r), o &= ~r;
      }
      if (a = $, t = F, t = yr(e, e === a ? t : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l = e.callbackNode, t === 0 || e === a && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return l !== null && l !== null && xd(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Eo(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && xd(l), fn(t)) {
          case 2:
          case 8:
            t = tp;
            break;
          case 32:
            t = Kf;
            break;
          case 268435456:
            t = lp;
            break;
          default:
            t = Kf;
        }
        return l = gh.bind(null, e), t = un(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && xd(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function gh(e, a) {
      if (se !== 0 && se !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Pr() && e.callbackNode !== t) return null;
      var l = F;
      return l = yr(e, e === $ ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l === 0 ? null : (rh(e, l, a), xh(e, oa()), e.callbackNode != null && e.callbackNode === t ? gh.bind(null, e) : null);
    }
    function gm(e, a) {
      if (Pr()) return null;
      rh(e, a, true);
    }
    function eI() {
      iI(function() {
        (V & 6) !== 0 ? un(ap, $S) : hh();
      });
    }
    function jn() {
      if (Ht === 0) {
        var e = Il;
        e === 0 && (e = rf, rf <<= 1, (rf & 261888) === 0 && (rf = 256)), Ht = e;
      }
      return Ht;
    }
    function Cm(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Rf(e);
    }
    function aI(e, a, t, l, u) {
      if (a === "submit" && t && t.stateNode === u) {
        var o = Cm((u[$e] || null).action), f = l.submitter;
        f && (a = (a = f[$e] || null) ? Cm(a.formAction) : f.getAttribute("formAction"), a !== null && (o = a, f = null));
        var r = new br("action", "action", null, l, u);
        e.push({ event: r, listeners: [{ instance: null, listener: function() {
          if (l.defaultPrevented) {
            if (Ht !== 0) {
              var d = new FormData(u, f);
              Ss(t, { pending: true, data: d, method: u.method, action: o }, null, d);
            }
          } else typeof o == "function" && (r.preventDefault(), d = new FormData(u, f), Ss(t, { pending: true, data: d, method: u.method, action: o }, o, d));
        }, currentTarget: u }] });
      }
    }
    for (vf = 0; vf < ss.length; vf++) bf = ss[vf], Sm = bf.toLowerCase(), Im = bf[0].toUpperCase() + bf.slice(1), Oa(Sm, "on" + Im);
    var bf, Sm, Im, vf;
    Oa(Dp, "onAnimationEnd");
    Oa(kp, "onAnimationIteration");
    Oa(Bp, "onAnimationStart");
    Oa("dblclick", "onDoubleClick");
    Oa("focusin", "onFocus");
    Oa("focusout", "onBlur");
    Oa(cS, "onTransitionRun");
    Oa(mS, "onTransitionStart");
    Oa(pS, "onTransitionCancel");
    Oa(Ep, "onTransitionEnd");
    mu("onMouseEnter", ["mouseout", "mouseover"]);
    mu("onMouseLeave", ["mouseout", "mouseover"]);
    mu("onPointerEnter", ["pointerout", "pointerover"]);
    mu("onPointerLeave", ["pointerout", "pointerover"]);
    wl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    wl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    wl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    wl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    wl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    wl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var bo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), tI = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bo));
    function Ch(e, a) {
      a = (a & 4) !== 0;
      for (var t = 0; t < e.length; t++) {
        var l = e[t], u = l.event;
        l = l.listeners;
        e: {
          var o = void 0;
          if (a) for (var f = l.length - 1; 0 <= f; f--) {
            var r = l[f], d = r.instance, s = r.currentTarget;
            if (r = r.listener, d !== o && u.isPropagationStopped()) break e;
            o = r, u.currentTarget = s;
            try {
              o(u);
            } catch (c) {
              Wf(c);
            }
            u.currentTarget = null, o = d;
          }
          else for (f = 0; f < l.length; f++) {
            if (r = l[f], d = r.instance, s = r.currentTarget, r = r.listener, d !== o && u.isPropagationStopped()) break e;
            o = r, u.currentTarget = s;
            try {
              o(u);
            } catch (c) {
              Wf(c);
            }
            u.currentTarget = null, o = d;
          }
        }
      }
    }
    function P(e, a) {
      var t = a[Lc];
      t === void 0 && (t = a[Lc] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Sh(a, e, 2, false), t.add(l));
    }
    function Nd(e, a, t) {
      var l = 0;
      a && (l |= 4), Sh(t, e, l, a);
    }
    var Af = "_reactListening" + Math.random().toString(36).slice(2);
    function Yn(e) {
      if (!e[Af]) {
        e[Af] = true, ip.forEach(function(t) {
          t !== "selectionchange" && (tI.has(t) || Nd(t, false, e), Nd(t, true, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Af] || (a[Af] = true, Nd("selectionchange", false, a));
      }
    }
    function Sh(e, a, t, l) {
      switch (Vh(a)) {
        case 2:
          var u = ZI;
          break;
        case 8:
          u = QI;
          break;
        default:
          u = ei;
      }
      t = u.bind(null, a, t, e), u = void 0, !os || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (u = true), l ? u !== void 0 ? e.addEventListener(a, t, { capture: true, passive: u }) : e.addEventListener(a, t, true) : u !== void 0 ? e.addEventListener(a, t, { passive: u }) : e.addEventListener(a, t, false);
    }
    function _d(e, a, t, l, u) {
      var o = l;
      if ((a & 1) === 0 && (a & 2) === 0 && l !== null) e: for (; ; ) {
        if (l === null) return;
        var f = l.tag;
        if (f === 3 || f === 4) {
          var r = l.stateNode.containerInfo;
          if (r === u) break;
          if (f === 4) for (f = l.return; f !== null; ) {
            var d = f.tag;
            if ((d === 3 || d === 4) && f.stateNode.containerInfo === u) return;
            f = f.return;
          }
          for (; r !== null; ) {
            if (f = il(r), f === null) return;
            if (d = f.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              l = o = f;
              continue e;
            }
            r = r.parentNode;
          }
        }
        l = l.return;
      }
      Cp(function() {
        var s = o, c = dn(t), L = [];
        e: {
          var n = Op.get(e);
          if (n !== void 0) {
            var p = br, g = e;
            switch (e) {
              case "keypress":
                if (kf(t) === 0) break e;
              case "keydown":
              case "keyup":
                p = FC;
                break;
              case "focusin":
                g = "focus", p = vd;
                break;
              case "focusout":
                g = "blur", p = vd;
                break;
              case "beforeblur":
              case "afterblur":
                p = vd;
                break;
              case "click":
                if (t.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                p = vc;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                p = DC;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                p = YC;
                break;
              case Dp:
              case kp:
              case Bp:
                p = EC;
                break;
              case Ep:
                p = QC;
                break;
              case "scroll":
              case "scrollend":
                p = MC;
                break;
              case "wheel":
                p = JC;
                break;
              case "copy":
              case "cut":
              case "paste":
                p = qC;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                p = Ac;
                break;
              case "submit":
                p = XC;
                break;
              case "toggle":
              case "beforetoggle":
                p = $C;
            }
            var y = (a & 4) !== 0, b = !y && (e === "scroll" || e === "scrollend"), m = y ? n !== null ? n + "Capture" : null : n;
            y = [];
            for (var i = s, h; i !== null; ) {
              var x = i;
              if (h = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || h === null || m === null || (x = ho(i, m), x != null && y.push(Ao(i, x, h))), b) break;
              i = i.return;
            }
            0 < y.length && (n = new p(n, g, null, t, c), L.push({ event: n, listeners: y }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (p = e === "mouseover" || e === "pointerover", n = e === "mouseout" || e === "pointerout", p && t !== us && (g = t.relatedTarget || t.fromElement) && (il(g) || g[Au])) break e;
            (n || p) && (g = c.window === c ? c : (p = c.ownerDocument) ? p.defaultView || p.parentWindow : window, n ? (p = t.relatedTarget || t.toElement, n = s, p = p ? il(p) : null, p !== null && (b = ko(p), y = p.tag, p !== b || y !== 5 && y !== 27 && y !== 6) && (p = null)) : (n = null, p = s), n !== p && (y = vc, x = "onMouseLeave", m = "onMouseEnter", i = "mouse", (e === "pointerout" || e === "pointerover") && (y = Ac, x = "onPointerLeave", m = "onPointerEnter", i = "pointer"), b = n == null ? g : Wu(n), h = p == null ? g : Wu(p), g = new y(x, i + "leave", n, t, c), g.target = b, g.relatedTarget = h, x = null, il(c) === s && (y = new y(m, i + "enter", p, t, c), y.target = h, y.relatedTarget = b, x = y), b = x, y = n && p ? jd(n, p, lI) : null, n !== null && ym(L, g, n, y, false), p !== null && b !== null && ym(L, b, p, y, true)));
          }
          e: {
            if (n = s ? Wu(s) : window, p = n.nodeName && n.nodeName.toLowerCase(), p === "select" || p === "input" && n.type === "file") var v = Rc;
            else if (Mc(n)) if (Ap) v = sS;
            else {
              v = rS;
              var D = fS;
            }
            else p = n.nodeName, !p || p.toLowerCase() !== "input" || n.type !== "checkbox" && n.type !== "radio" ? s && rn(s.elementType) && (v = Rc) : v = dS;
            if (v && (v = v(e, s))) {
              bp(L, v, t, c);
              break e;
            }
            D && D(e, n, s);
          }
          switch (D = s ? Wu(s) : window, e) {
            case "focusin":
              (Mc(D) || D.contentEditable === "true") && (Ql = D, rs = s, lo = null);
              break;
            case "focusout":
              lo = rs = Ql = null;
              break;
            case "mousedown":
              ds = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ds = false, Ec(L, t, c);
              break;
            case "selectionchange":
              if (iS) break;
            case "keydown":
            case "keyup":
              Ec(L, t, c);
          }
          var A;
          if (cn) e: {
            switch (e) {
              case "compositionstart":
                var S = "onCompositionStart";
                break e;
              case "compositionend":
                S = "onCompositionEnd";
                break e;
              case "compositionupdate":
                S = "onCompositionUpdate";
                break e;
            }
            S = void 0;
          }
          else Zl ? yp(e, t) && (S = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (S = "onCompositionStart");
          S && (Ip && t.locale !== "ko" && (Zl || S !== "onCompositionStart" ? S === "onCompositionEnd" && Zl && (A = Sp()) : (Ot = c, sn = "value" in Ot ? Ot.value : Ot.textContent, Zl = true)), D = Cr(s, S), 0 < D.length && (S = new bc(S, e, null, t, c), L.push({ event: S, listeners: D }), A ? S.data = A : (A = vp(t), A !== null && (S.data = A)))), (A = aS ? tS(e, t) : lS(e, t)) && (S = Cr(s, "onBeforeInput"), 0 < S.length && (D = new bc("onBeforeInput", "beforeinput", null, t, c), L.push({ event: D, listeners: S }), D.data = A)), aI(L, e, s, t, c);
        }
        Ch(L, a);
      });
    }
    function Ao(e, a, t) {
      return { instance: e, listener: a, currentTarget: t };
    }
    function Cr(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var u = e, o = u.stateNode;
        if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || o === null || (u = ho(e, t), u != null && l.unshift(Ao(e, u, o)), u = ho(e, a), u != null && l.push(Ao(e, u, o))), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function lI(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function ym(e, a, t, l, u) {
      for (var o = a._reactName, f = []; t !== null && t !== l; ) {
        var r = t, d = r.alternate, s = r.stateNode;
        if (r = r.tag, d !== null && d === l) break;
        r !== 5 && r !== 26 && r !== 27 || s === null || (d = s, u ? (s = ho(t, o), s != null && f.unshift(Ao(t, s, d))) : u || (s = ho(t, o), s != null && f.push(Ao(t, s, d)))), t = t.return;
      }
      f.length !== 0 && e.push({ event: a, listeners: f });
    }
    var uI = /\r\n?/g, oI = /\u0000|\uFFFD/g;
    function vm(e) {
      return (typeof e == "string" ? e : "" + e).replace(uI, `
`).replace(oI, "");
    }
    function Ih(e, a) {
      return a = vm(a), vm(e) === a;
    }
    function Z(e, a, t, l, u, o) {
      switch (t) {
        case "children":
          if (typeof l == "string") a === "body" || a === "textarea" && l === "" || pu(e, l);
          else if (typeof l == "number" || typeof l == "bigint") a !== "body" && pu(e, "" + l);
          else return;
          break;
        case "className":
          nf(e, "class", l);
          break;
        case "tabIndex":
          nf(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          nf(e, t, l);
          break;
        case "style":
          gp(e, l, o);
          return;
        case "data":
          if (a !== "object") {
            nf(e, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (a !== "a" || t !== "href")) {
            e.removeAttribute(t);
            break;
          }
          if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = Rf(l), e.setAttribute(t, l);
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            e.setAttribute(t, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else typeof o == "function" && (t === "formAction" ? (a !== "input" && Z(e, a, "name", u.name, u, null), Z(e, a, "formEncType", u.formEncType, u, null), Z(e, a, "formMethod", u.formMethod, u, null), Z(e, a, "formTarget", u.formTarget, u, null)) : (Z(e, a, "encType", u.encType, u, null), Z(e, a, "method", u.method, u, null), Z(e, a, "target", u.target, u, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = Rf(l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = ja);
          return;
        case "onScroll":
          l != null && P("scroll", e);
          return;
        case "onScrollEnd":
          l != null && P("scrollend", e);
          return;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(C(61));
            if (t = l.__html, t != null) {
              if (u.children != null) throw Error(C(60));
              o?.__html !== t && (e.innerHTML = t);
            }
          }
          break;
        case "multiple":
          e.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          e.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
            e.removeAttribute("xlink:href");
            break;
          }
          t = Rf(l), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", t);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, l) : e.removeAttribute(t);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, "") : e.removeAttribute(t);
          break;
        case "capture":
        case "download":
          l === true ? e.setAttribute(t, "") : l !== false && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, l) : e.removeAttribute(t);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(t, l) : e.removeAttribute(t);
          break;
        case "rowSpan":
        case "start":
          l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(t) : e.setAttribute(t, l);
          break;
        case "popover":
          P("beforetoggle", e), P("toggle", e), Mf(e, "popover", l);
          break;
        case "xlinkActuate":
          ot(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          ot(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          ot(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          ot(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          ot(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          ot(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          ot(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          ot(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          ot(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          Mf(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") t = TC.get(t) || t, Mf(e, t, l);
          else return;
      }
      G = true;
    }
    function Xs(e, a, t, l, u, o) {
      switch (t) {
        case "style":
          gp(e, l, o);
          return;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(C(61));
            if (t = l.__html, t != null) {
              if (u.children != null) throw Error(C(60));
              o?.__html !== t && (e.innerHTML = t);
            }
          }
          break;
        case "children":
          if (typeof l == "string") pu(e, l);
          else if (typeof l == "number" || typeof l == "bigint") pu(e, "" + l);
          else return;
          break;
        case "onScroll":
          l != null && P("scroll", e);
          return;
        case "onScrollEnd":
          l != null && P("scrollend", e);
          return;
        case "onClick":
          l != null && (e.onclick = ja);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!cp.hasOwnProperty(t)) e: {
            if (t[0] === "o" && t[1] === "n" && (u = t.endsWith("Capture"), o = t.slice(2, u ? t.length - 7 : void 0), a = e[$e] || null, a = a != null ? a[t] : null, typeof a == "function" && e.removeEventListener(o, a, u), typeof l == "function")) {
              typeof a != "function" && a !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(o, l, u);
              break e;
            }
            G = true, t in e ? e[t] = l : l === true ? e.setAttribute(t, "") : Mf(e, t, l);
          }
          return;
      }
      G = true;
    }
    function Oe(e, a, t) {
      switch (a) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          P("error", e), P("load", e);
          var l = false, u = false, o;
          for (o in t) if (t.hasOwnProperty(o)) {
            var f = t[o];
            if (f != null) switch (o) {
              case "src":
                l = true;
                break;
              case "srcSet":
                u = true;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(C(137, a));
              default:
                Z(e, a, o, f, t, null);
            }
          }
          u && Z(e, a, "srcSet", t.srcSet, t, null), l && Z(e, a, "src", t.src, t, null);
          return;
        case "input":
          P("invalid", e);
          var r = o = f = u = null, d = null, s = null;
          for (l in t) if (t.hasOwnProperty(l)) {
            var c = t[l];
            if (c != null) switch (l) {
              case "name":
                u = c;
                break;
              case "type":
                f = c;
                break;
              case "checked":
                d = c;
                break;
              case "defaultChecked":
                s = c;
                break;
              case "value":
                o = c;
                break;
              case "defaultValue":
                r = c;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(C(137, a));
                break;
              default:
                Z(e, a, l, c, t, null);
            }
          }
          Lp(e, o, r, d, s, f, u, false);
          return;
        case "select":
          P("invalid", e), l = f = o = null;
          for (u in t) if (t.hasOwnProperty(u) && (r = t[u], r != null)) switch (u) {
            case "value":
              o = r;
              break;
            case "defaultValue":
              f = r;
              break;
            case "multiple":
              l = r;
            default:
              Z(e, a, u, r, t, null);
          }
          a = o, t = f, e.multiple = !!l, a != null ? lu(e, !!l, a, false) : t != null && lu(e, !!l, t, true);
          return;
        case "textarea":
          P("invalid", e), o = u = l = null;
          for (f in t) if (t.hasOwnProperty(f) && (r = t[f], r != null)) switch (f) {
            case "value":
              l = r;
              break;
            case "defaultValue":
              u = r;
              break;
            case "children":
              o = r;
              break;
            case "dangerouslySetInnerHTML":
              if (r != null) throw Error(C(91));
              break;
            default:
              Z(e, a, f, r, t, null);
          }
          xp(e, l, u, o);
          return;
        case "option":
          for (d in t) t.hasOwnProperty(d) && (l = t[d], l != null) && (d === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Z(e, a, d, l, t, null));
          return;
        case "dialog":
          P("beforetoggle", e), P("toggle", e), P("cancel", e), P("close", e);
          break;
        case "iframe":
        case "object":
          P("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < bo.length; l++) P(bo[l], e);
          break;
        case "image":
          P("error", e), P("load", e);
          break;
        case "details":
          P("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          P("error", e), P("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (s in t) if (t.hasOwnProperty(s) && (l = t[s], l != null)) switch (s) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(C(137, a));
            default:
              Z(e, a, s, l, t, null);
          }
          return;
        default:
          if (rn(a)) {
            for (c in t) t.hasOwnProperty(c) && (l = t[c], l !== void 0 && Xs(e, a, c, l, t, void 0));
            return;
          }
      }
      for (r in t) t.hasOwnProperty(r) && (l = t[r], l != null && Z(e, a, r, l, t, null));
    }
    var fI = {};
    function rI(e, a, t, l) {
      switch (a) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var u = null, o = null, f = null, r = null, d = null, s = null, c = null;
          for (p in t) {
            var L = t[p];
            if (t.hasOwnProperty(p) && L != null) switch (p) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = L;
              default:
                l.hasOwnProperty(p) || Z(e, a, p, null, l, L);
            }
          }
          for (var n in l) {
            var p = l[n];
            if (L = t[n], l.hasOwnProperty(n) && (p != null || L != null)) switch (n) {
              case "type":
                p !== L && (G = true), o = p;
                break;
              case "name":
                p !== L && (G = true), u = p;
                break;
              case "checked":
                p !== L && (G = true), s = p;
                break;
              case "defaultChecked":
                p !== L && (G = true), c = p;
                break;
              case "value":
                p !== L && (G = true), f = p;
                break;
              case "defaultValue":
                p !== L && (G = true), r = p;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(C(137, a));
                break;
              default:
                p !== L && Z(e, a, n, p, l, L);
            }
          }
          ls(e, f, r, d, s, c, o, u);
          return;
        case "select":
          p = f = r = n = null;
          for (o in t) if (d = t[o], t.hasOwnProperty(o) && d != null) switch (o) {
            case "value":
              break;
            case "multiple":
              p = d;
            default:
              l.hasOwnProperty(o) || Z(e, a, o, null, l, d);
          }
          for (u in l) if (o = l[u], d = t[u], l.hasOwnProperty(u) && (o != null || d != null)) switch (u) {
            case "value":
              o !== d && (G = true), n = o;
              break;
            case "defaultValue":
              o !== d && (G = true), r = o;
              break;
            case "multiple":
              o !== d && (G = true), f = o;
            default:
              o !== d && Z(e, a, u, o, l, d);
          }
          a = r, t = f, l = p, n != null ? lu(e, !!t, n, false) : !!l != !!t && (a != null ? lu(e, !!t, a, true) : lu(e, !!t, t ? [] : "", false));
          return;
        case "textarea":
          p = n = null;
          for (r in t) if (u = t[r], t.hasOwnProperty(r) && u != null && !l.hasOwnProperty(r)) switch (r) {
            case "value":
              break;
            case "children":
              break;
            default:
              Z(e, a, r, null, l, u);
          }
          for (f in l) if (u = l[f], o = t[f], l.hasOwnProperty(f) && (u != null || o != null)) switch (f) {
            case "value":
              u !== o && (G = true), n = u;
              break;
            case "defaultValue":
              u !== o && (G = true), p = u;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (u != null) throw Error(C(91));
              break;
            default:
              u !== o && Z(e, a, f, u, l, o);
          }
          hp(e, n, p);
          return;
        case "option":
          for (var g in t) n = t[g], t.hasOwnProperty(g) && n != null && !l.hasOwnProperty(g) && (g === "selected" ? e.selected = false : Z(e, a, g, null, l, n));
          for (d in l) n = l[d], p = t[d], l.hasOwnProperty(d) && n !== p && (n != null || p != null) && (d === "selected" ? (n !== p && (G = true), e.selected = n && typeof n != "function" && typeof n != "symbol") : Z(e, a, d, n, l, p));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var y in t) n = t[y], t.hasOwnProperty(y) && n != null && !l.hasOwnProperty(y) && Z(e, a, y, null, l, n);
          for (s in l) if (n = l[s], p = t[s], l.hasOwnProperty(s) && n !== p && (n != null || p != null)) switch (s) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (n != null) throw Error(C(137, a));
              break;
            default:
              Z(e, a, s, n, l, p);
          }
          return;
        default:
          if (rn(a)) {
            for (var b in t) n = t[b], t.hasOwnProperty(b) && n !== void 0 && !l.hasOwnProperty(b) && Xs(e, a, b, void 0, l, n);
            for (c in l) n = l[c], p = t[c], !l.hasOwnProperty(c) || n === p || n === void 0 && p === void 0 || Xs(e, a, c, n, l, p);
            return;
          }
      }
      for (var m in t) n = t[m], t.hasOwnProperty(m) && n != null && !l.hasOwnProperty(m) && Z(e, a, m, null, l, n);
      for (L in l) n = l[L], p = t[L], !l.hasOwnProperty(L) || n === p || n == null && p == null || Z(e, a, L, n, l, p);
    }
    function bm(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return true;
        default:
          return false;
      }
    }
    function dI() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var u = t[l], o = u.transferSize, f = u.initiatorType, r = u.duration;
          if (o && r && bm(f)) {
            for (f = 0, r = u.responseEnd, l += 1; l < t.length; l++) {
              var d = t[l], s = d.startTime;
              if (s > r) break;
              var c = d.transferSize, L = d.initiatorType;
              c && bm(L) && (d = d.responseEnd, f += c * (d < r ? 1 : (r - s) / (d - s)));
            }
            if (--l, a += 8 * (o + f) / (u.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var js = null, Ys = null;
    function To(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Am(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function yh(e, a) {
      if (e === 0) switch (a) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
      return e === 1 && a === "foreignObject" ? 0 : e;
    }
    function vh(e, a, t, l) {
      return t = To(t).createElement(e), t[De] = l, t[$e] = a, Oe(t, e, a), we(t), t;
    }
    function Zs(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var Fd = null;
    function sI() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Fd ? false : (Fd = e, true) : (Fd = null, false);
    }
    var Zn = typeof setTimeout == "function" ? setTimeout : void 0, nI = typeof clearTimeout == "function" ? clearTimeout : void 0, Tm = typeof Promise == "function" ? Promise : void 0, wm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Zn, iI = typeof queueMicrotask == "function" ? queueMicrotask : typeof Tm < "u" ? function(e) {
      return Tm.resolve(null).then(e).catch(cI);
    } : Zn;
    function cI(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function al(e) {
      return e === "head";
    }
    function Mm(e, a) {
      var t = a, l = 0;
      do {
        var u = t.nextSibling;
        if (e.removeChild(t), u && u.nodeType === 8) if (t = u.data, t === "/$" || t === "/&") {
          if (l === 0) {
            e.removeChild(u), bu(a);
            return;
          }
          l--;
        } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&") l++;
        else if (t === "html") Vd(e.ownerDocument.documentElement);
        else if (t === "head") {
          t = e.ownerDocument.head, Vd(t);
          for (var o = t.firstChild; o; ) {
            var f = o.nextSibling, r = o.nodeName;
            o[qo] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && o.rel.toLowerCase() === "stylesheet" || t.removeChild(o), o = f;
          }
        } else t === "body" && Vd(e.ownerDocument.body);
        t = u;
      } while (t);
      bu(a);
    }
    function Rm(e, a) {
      var t = e;
      e = 0;
      do {
        var l = t.nextSibling;
        if (t.nodeType === 1 ? a ? (t._stashedDisplay = t.style.display, t.style.display = "none") : (t.style.display = t._stashedDisplay || "", t.getAttribute("style") === "" && t.removeAttribute("style")) : t.nodeType === 3 && (a ? (t._stashedText = t.nodeValue, t.nodeValue = "") : t.nodeValue = t._stashedText || ""), l && l.nodeType === 8) if (t = l.data, t === "/$") {
          if (e === 0) break;
          e--;
        } else t !== "$" && t !== "$?" && t !== "$~" && t !== "$!" || e++;
        t = l;
      } while (t);
    }
    function bh(e, a, t) {
      if (a = CSS.escape(a) !== a ? "r-" + btoa(a).replace(/=/g, "") : a, e.style.viewTransitionName = a, t != null && (e.style.viewTransitionClass = t), t = getComputedStyle(e), t.display === "inline") {
        if (a = e.getClientRects(), a.length === 1) var l = 1;
        else for (var u = l = 0; u < a.length; u++) {
          var o = a[u];
          0 < o.width && 0 < o.height && l++;
        }
        l === 1 && (e = e.style, e.display = a.length === 1 ? "inline-block" : "block", e.marginTop = "-" + t.paddingTop, e.marginBottom = "-" + t.paddingBottom);
      }
    }
    function Ah(e, a) {
      e = e.style, a = a.style;
      var t = a != null ? a.hasOwnProperty("viewTransitionName") ? a.viewTransitionName : a.hasOwnProperty("view-transition-name") ? a["view-transition-name"] : null : null;
      e.viewTransitionName = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), t = a != null ? a.hasOwnProperty("viewTransitionClass") ? a.viewTransitionClass : a.hasOwnProperty("view-transition-class") ? a["view-transition-class"] : null : null, e.viewTransitionClass = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), e.display === "inline-block" && (a == null ? e.display = e.margin = "" : (t = a.display, e.display = t == null || typeof t == "boolean" ? "" : t, t = a.margin, t != null ? e.margin = t : (t = a.hasOwnProperty("marginTop") ? a.marginTop : a["margin-top"], e.marginTop = t == null || typeof t == "boolean" ? "" : t, a = a.hasOwnProperty("marginBottom") ? a.marginBottom : a["margin-bottom"], e.marginBottom = a == null || typeof a == "boolean" ? "" : a)));
    }
    function Th(e, a, t) {
      return t = t.ownerDocument.defaultView, { rect: e, abs: a.position === "absolute" || a.position === "fixed", clip: a.clipPath !== "none" || a.overflow !== "visible" || a.filter !== "none" || a.mask !== "none" || a.mask !== "none" || a.borderRadius !== "0px", view: 0 <= e.bottom && 0 <= e.right && e.top <= t.innerHeight && e.left <= t.innerWidth };
    }
    function Qs(e) {
      var a = e.getBoundingClientRect(), t = getComputedStyle(e);
      return Th(a, t, e);
    }
    function mI(e) {
      var a = e.getBoundingClientRect();
      a = new DOMRect(a.x + 2e4, a.y + 2e4, a.width, a.height);
      var t = getComputedStyle(e);
      return Th(a, t, e);
    }
    function pI(e) {
      return e.documentElement.clientHeight;
    }
    function LI(e) {
      this.addEventListener("load", e), this.addEventListener("error", e);
    }
    function hI(e, a, t, l, u, o, f, r, d) {
      var s = a.nodeType === 9 ? a : a.ownerDocument;
      try {
        var c = s.startViewTransition({ update: function() {
          var n = s.defaultView, p = n.navigation && n.navigation.transition, g = s.fonts.status;
          l();
          var y = [];
          if (g === "loaded" && (pI(s), s.fonts.status === "loading" && y.push(s.fonts.ready)), g = y.length, e !== null) for (var b = e.suspenseyImages, m = 0, i = 0; i < b.length; i++) {
            var h = b[i];
            if (!h.complete) {
              var x = h.getBoundingClientRect();
              if (0 < x.bottom && 0 < x.right && x.top < n.innerHeight && x.left < n.innerWidth) {
                if (m += Hh(h), m > Vf) {
                  y.length = g;
                  break;
                }
                h = new Promise(LI.bind(h)), y.push(h);
              }
            }
          }
          if (0 < y.length) return n = Promise.race([Promise.all(y), new Promise(function(v) {
            return setTimeout(v, 500);
          })]).then(u, u), (p ? Promise.allSettled([p.finished, n]) : n).then(o, o);
          if (u(), p) return p.finished.then(o, o);
          o();
        }, types: t });
        s.__reactViewTransition = c;
        var L = [];
        return c.ready.then(function() {
          for (var n = s.documentElement.getAnimations({ subtree: true }), p = 0; p < n.length; p++) {
            var g = n[p], y = g.effect, b = y.pseudoElement;
            if (b != null && b.startsWith("::view-transition")) {
              L.push(g), g = y.getKeyframes();
              for (var m = b = void 0, i = true, h = 0; h < g.length; h++) {
                var x = g[h], v = x.width;
                if (b === void 0) b = v;
                else if (b !== v) {
                  i = false;
                  break;
                }
                if (v = x.height, m === void 0) m = v;
                else if (m !== v) {
                  i = false;
                  break;
                }
                delete x.width, delete x.height, x.transform === "none" && delete x.transform;
              }
              i && b !== void 0 && m !== void 0 && (y.setKeyframes(g), i = getComputedStyle(y.target, y.pseudoElement), i.width !== b || i.height !== m) && (i = g[0], i.width = b, i.height = m, i = g[g.length - 1], i.width = b, i.height = m, y.setKeyframes(g));
            }
          }
          f();
        }, function(n) {
          s.__reactViewTransition === c && (s.__reactViewTransition = null);
          try {
            typeof n == "object" && n !== null && n.name === "InvalidStateError" && (n.message === "View transition was skipped because document visibility state is hidden." || n.message === "Skipping view transition because document visibility state has become hidden." || n.message === "Skipping view transition because viewport size changed." || n.message === "Transition was aborted because of invalid state") && (n = null), n !== null && d(n);
          } finally {
            l(), u(), f();
          }
        }), c.finished.finally(function() {
          for (var n = 0; n < L.length; n++) L[n].cancel();
          s.__reactViewTransition === c && (s.__reactViewTransition = null), r();
        }), c;
      } catch {
        return l(), u(), f(), null;
      }
    }
    function cl(e, a) {
      this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + a + ")";
    }
    cl.prototype.animate = function(e, a) {
      return a = typeof a == "number" ? { duration: a } : ee({}, a), a.pseudoElement = this._selector, this._scope.animate(e, a);
    };
    cl.prototype.getAnimations = function() {
      for (var e = this._scope, a = this._selector, t = e.getAnimations({ subtree: true }), l = [], u = 0; u < t.length; u++) {
        var o = t[u].effect;
        o !== null && o.target === e && o.pseudoElement === a && l.push(t[u]);
      }
      return l;
    };
    cl.prototype.getComputedStyle = function() {
      return getComputedStyle(this._scope, this._selector);
    };
    function wh(e) {
      return { name: e, group: new cl("group", e), imagePair: new cl("image-pair", e), old: new cl("old", e), new: new cl("new", e) };
    }
    function na(e) {
      this._fragmentFiber = e, this._observers = this._eventListeners = null;
    }
    na.prototype.addEventListener = function(e, a, t) {
      var l = null, u = null;
      if (!(t != null && typeof t != "boolean" && (l = t.signal || null, l !== null && l.aborted))) {
        this._eventListeners === null && (this._eventListeners = []);
        var o = this._eventListeners;
        if (Mh(o, e, a, t) === -1) {
          var f = this, r = a;
          t != null && typeof t != "boolean" && t.once === true && (r = function(d) {
            f.removeEventListener(e, a, t), typeof a == "function" ? a.call(this, d) : a.handleEvent(d);
          }), l !== null && (u = f.removeEventListener.bind(f, e, a, t), l.addEventListener("abort", u, { once: true }), u = l.removeEventListener.bind(l, "abort", u)), l = Su(t), o.push({ type: e, listener: a, optionsOrUseCapture: t, attachedListener: r, cleanup: u }), We(this._fragmentFiber.child, false, xI, e, r, l);
        }
        this._eventListeners = o;
      }
    };
    function xI(e, a, t, l) {
      return Ce(e).addEventListener(a, t, l), false;
    }
    na.prototype.removeEventListener = function(e, a, t) {
      var l = this._eventListeners;
      if (l !== null && (a = Mh(l, e, a, t), a !== -1)) {
        var u = l[a];
        t = u.attachedListener;
        var o = u.cleanup;
        u = Su(u.optionsOrUseCapture), We(this._fragmentFiber.child, false, gI, e, t, u), l.splice(a, 1), o !== null && o();
      }
    };
    function gI(e, a, t, l) {
      return Ce(e).removeEventListener(a, t, l), false;
    }
    function Su(e) {
      return e != null && typeof e != "boolean" && (e.once === true || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
    }
    function Dm(e) {
      return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
    }
    function Mh(e, a, t, l) {
      if (e.length === 0) return -1;
      l = Dm(l);
      for (var u = 0; u < e.length; u++) {
        var o = e[u];
        if (o.type === a && o.listener === t && Dm(o.optionsOrUseCapture) === l) return u;
      }
      return -1;
    }
    na.prototype.dispatchEvent = function(e) {
      var a = Tl(this._fragmentFiber);
      if (a === null) return true;
      a = Ce(a);
      var t = this._eventListeners;
      if (t !== null && 0 < t.length || !e.bubbles) {
        var l = a.nodeType === 9 ? a.createComment("") : document.createTextNode("");
        if (t) for (var u = 0; u < t.length; u++) {
          var o = t[u];
          l.addEventListener(o.type, o.attachedListener, Su(o.optionsOrUseCapture));
        }
        if (a.appendChild(l), e = l.dispatchEvent(e), t) for (u = 0; u < t.length; u++) o = t[u], l.removeEventListener(o.type, o.attachedListener, Su(o.optionsOrUseCapture));
        return a.removeChild(l), e;
      }
      return a.dispatchEvent(e);
    };
    na.prototype.focus = function(e) {
      We(this._fragmentFiber.child, true, Rh, e, void 0, void 0);
    };
    function Rh(e, a) {
      return e.tag === 6 ? false : (e = Ce(e), DI(e, a));
    }
    na.prototype.focusLast = function(e) {
      var a = [];
      We(this._fragmentFiber.child, true, Qn, a, void 0, void 0);
      for (var t = a.length - 1; 0 <= t && !Rh(a[t], e); t--) ;
    };
    function Qn(e, a) {
      return a.push(e), false;
    }
    na.prototype.blur = function() {
      var e = Tl(this._fragmentFiber);
      e !== null && (e = Ce(e), e = To(e).activeElement, e !== null && We(this._fragmentFiber.child, false, CI, e, void 0, void 0));
    };
    function CI(e, a) {
      return e.tag === 6 ? false : (e = Ce(e), e === a || e.contains(a) ? (a.blur(), true) : false);
    }
    na.prototype.observeUsing = function(e) {
      this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), We(this._fragmentFiber.child, false, SI, e, void 0, void 0);
    };
    function SI(e, a) {
      return e.tag === 6 || (e = Ce(e), a.observe(e)), false;
    }
    na.prototype.unobserveUsing = function(e) {
      var a = this._observers;
      if (a !== null && a.has(e)) {
        a.delete(e), We(this._fragmentFiber.child, false, II, e, void 0, void 0);
        for (var t = a = 0; t < Ba.length; t++) {
          var l = Ba[t];
          l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : Ba[a++] = l;
        }
        Ba.length = a;
      }
    };
    function II(e, a) {
      return e.tag === 6 || (e = Ce(e), a.unobserve(e)), false;
    }
    var Ba = [], Gd = false;
    function yI(e, a, t) {
      Ba.push({ fragmentInstance: e, observer: a, instance: t }), Gd || (Gd = true, kI(function() {
        Gd = false;
        var l = Ba;
        Ba = [];
        for (var u = 0; u < l.length; u++) {
          var o = l[u];
          o.observer.unobserve(o.instance);
        }
      }));
    }
    na.prototype.getClientRects = function() {
      var e = [];
      return We(this._fragmentFiber.child, false, vI, e, void 0, void 0), e;
    };
    function vI(e, a) {
      if (e.tag === 6) {
        e = e.stateNode;
        var t = e.ownerDocument.createRange();
        t.selectNodeContents(e), a.push.apply(a, t.getClientRects());
      } else e = Ce(e), a.push.apply(a, e.getClientRects());
      return false;
    }
    na.prototype.getRootNode = function(e) {
      var a = Tl(this._fragmentFiber);
      return a === null ? this : Ce(a).getRootNode(e);
    };
    na.prototype.compareDocumentPosition = function(e) {
      var a = Tl(this._fragmentFiber);
      if (a === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var t = [];
      We(this._fragmentFiber.child, false, Qn, t, void 0, void 0);
      var l = Ce(a);
      if (t.length === 0) {
        if (t = l, sc(this._fragmentFiber)) {
          e: {
            for (a = this._fragmentFiber.return; a !== null; ) {
              if (a.tag === 4) {
                a = a.stateNode.containerInfo;
                break e;
              }
              if (a.tag === 3 || a.tag === 5 || a.tag === 27) break;
              a = a.return;
            }
            a = null;
          }
          a != null && (t = a);
        }
        a = this._fragmentFiber;
        var u = l = t.compareDocumentPosition(e);
        return t === e ? u = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (t = Jm(a)[1], t === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = Ce(t).compareDocumentPosition(e), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      }
      a = Ce(t[0]), u = Ce(t[t.length - 1]);
      var o = sc(this._fragmentFiber) ? a.parentElement : l;
      if (o == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      l = o.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
      var f = a.compareDocumentPosition(e), r = u.compareDocumentPosition(e), d = f & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return r = l && o && f & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, a = l && a === e || o && u === e || d || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && a === e || !o && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, a & Node.DOCUMENT_POSITION_DISCONNECTED || a & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || bI(a, this._fragmentFiber, t[0], t[t.length - 1], e) ? a : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    };
    function bI(e, a, t, l, u) {
      var o = il(u);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (t = !!o) e: {
          for (; o !== null; ) {
            if (o.tag === 7 && (o === a || o.alternate === a)) {
              t = true;
              break e;
            }
            o = o.return;
          }
          t = false;
        }
        return t;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (o === null) return o = u.ownerDocument, u === o || u === o.documentElement || u === o.body;
        e: {
          for (o = a, a = Tl(a); o !== null; ) {
            if (!(o.tag !== 5 && o.tag !== 3 && o.tag !== 27 || o !== a && o.alternate !== a)) {
              o = true;
              break e;
            }
            o = o.return;
          }
          o = false;
        }
        return o;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING ? ((a = !!o) && !(a = o === t) && (a = jd(t, o, nc), a === null ? a = false : (We(a, true, eC, o, t), o = Vl, Vl = null, a = o !== null)), a) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((a = !!o) && !(a = o === l) && (a = jd(l, o, nc), a === null ? a = false : (We(a, true, aC, o, l), o = Vl, Xd = Vl = null, a = o !== null)), a) : false;
    }
    function km(e, a) {
      var t = e.ownerDocument.createRange();
      t.selectNodeContents(e), e = t.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, a ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
    }
    na.prototype.scrollIntoView = function(e) {
      if (typeof e == "object") throw Error(C(566));
      var a = [];
      We(this._fragmentFiber.child, false, Qn, a, void 0, void 0);
      var t = e !== false;
      if (a.length === 0) {
        var l = Jm(this._fragmentFiber);
        if (l = t ? l[1] || l[0] || Tl(this._fragmentFiber) : l[0] || l[1], l === null) return;
        if (l.tag === 6) {
          e = Ce(l), km(e, t);
          return;
        }
        if (l = Ce(l), l.nodeType !== 9) {
          if (l.nodeType === 11) {
            t = "host" in l ? l.host : null, t !== null && t.scrollIntoView(e);
            return;
          }
          l.scrollIntoView(e);
        }
      }
      for (l = t ? a.length - 1 : 0; l !== (t ? -1 : a.length); ) {
        var u = a[l];
        u.tag === 6 ? (u = Ce(u), km(u, t)) : Ce(u).scrollIntoView(e), l += t ? -1 : 1;
      }
    };
    function AI(e, a) {
      return e = Ce(e), Dh(e, a), false;
    }
    function Dh(e, a) {
      e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(a);
    }
    function kh(e, a) {
      var t = a._eventListeners;
      if (t !== null) for (var l = 0; l < t.length; l++) {
        var u = t[l];
        e.addEventListener(u.type, u.attachedListener, Su(u.optionsOrUseCapture));
      }
      e.nodeType !== 3 && (t = a._observers, t !== null && t.forEach(function(o) {
        for (var f = 0, r = 0; r < Ba.length; r++) {
          var d = Ba[r];
          (d.fragmentInstance !== a || d.observer !== o || d.instance !== e) && (Ba[f++] = d);
        }
        Ba.length = f, o.observe(e);
      }), Dh(e, a));
    }
    function TI(e, a) {
      var t = a._eventListeners;
      if (t !== null) for (var l = 0; l < t.length; l++) {
        var u = t[l];
        e.removeEventListener(u.type, u.attachedListener, Su(u.optionsOrUseCapture));
      }
      e.nodeType !== 3 && (t = a._observers, t !== null && t.forEach(function(o) {
        typeof o.rootMargin == "string" ? yI(a, o, e) : o.unobserve(e);
      }), e.reactFragments != null && e.reactFragments.delete(a));
    }
    function Ks(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Ks(t), vr(t);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (t.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(t);
      }
    }
    function wI(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var u = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
        } else if (l) {
          if (!e[qo]) switch (a) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence")) break;
              if (o !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title)) break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
              return e;
            default:
              return e;
          }
        } else if (a === "input" && e.type === "hidden") {
          var o = u.name == null ? null : "" + u.name;
          if (u.type === "hidden" && e.getAttribute("name") === o) return e;
        } else return e;
        if (e = ya(e.nextSibling), e === null) break;
      }
      return null;
    }
    function MI(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; ) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ya(e.nextSibling), e === null)) return null;
      return e;
    }
    function Bh(e, a) {
      for (; e.nodeType !== 8; ) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ya(e.nextSibling), e === null)) return null;
      return e;
    }
    function Js(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Kn(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function RI(e, a) {
      var t = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = a;
      else if (e.data !== "$?" || t.readyState !== "loading") a();
      else {
        var l = function() {
          a(), t.removeEventListener("DOMContentLoaded", l);
        };
        t.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
      }
    }
    function ya(e) {
      for (; e != null; e = e.nextSibling) {
        var a = e.nodeType;
        if (a === 1 || a === 3) break;
        if (a === 8) {
          if (a = e.data, a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&" || a === "F!" || a === "F") break;
          if (a === "/$" || a === "/&") return null;
        }
      }
      return e;
    }
    var Ws = null;
    function Bm(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0) return ya(e.nextSibling);
            a--;
          } else t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Em(e) {
      e = e.previousSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&") {
            if (a === 0) return e;
            a--;
          } else t !== "/$" && t !== "/&" || a++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function DI(e, a) {
      function t() {
        l = true;
      }
      if (e.ownerDocument.activeElement === e) return true;
      var l = false;
      try {
        e.ownerDocument.addEventListener("focus", t, true), (e.focus || HTMLElement.prototype.focus).call(e, a);
      } finally {
        e.ownerDocument.removeEventListener("focus", t, true);
      }
      return l;
    }
    function kI(e) {
      wm(function() {
        wm(function(a) {
          return e(a);
        });
      });
    }
    function Eh(e, a, t) {
      switch (a = To(t), e) {
        case "html":
          if (e = a.documentElement, !e) throw Error(C(452));
          return e;
        case "head":
          if (e = a.head, !e) throw Error(C(453));
          return e;
        case "body":
          if (e = a.body, !e) throw Error(C(454));
          return e;
        default:
          throw Error(C(451));
      }
    }
    function Oh(e, a, t) {
      for (var l in t) {
        var u = t[l];
        t.hasOwnProperty(l) && u != null && Z(e, a, l, null, fI, u);
      }
      t.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ja && (e.onclick = null), vr(e);
    }
    function Vd(e) {
      for (var a = e.attributes; a.length; ) e.removeAttributeNode(a[0]);
      vr(e);
    }
    var va = /* @__PURE__ */ new Map(), Om = /* @__PURE__ */ new Set();
    function wo(e) {
      if (typeof e.getRootNode == "function") {
        var a = e.getRootNode();
        if (a.nodeType === 9 || a.nodeType === 11) return a;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var Ct = X.d;
    X.d = { f: BI, r: EI, D: OI, C: qI, L: zI, m: UI, X: PI, S: HI, M: NI };
    function BI() {
      var e = Ct.f(), a = Ur();
      return e || a;
    }
    function EI(e) {
      var a = Tu(e);
      a !== null && a.tag === 5 && a.type === "form" ? gL(a) : Ct.r(e);
    }
    var Du = typeof document > "u" ? null : document;
    function qh(e, a, t) {
      var l = Du;
      if (l && typeof a == "string" && a) {
        var u = Ca(a);
        u = 'link[rel="' + e + '"][href="' + u + '"]', typeof t == "string" && (u += '[crossorigin="' + t + '"]'), Om.has(u) || (Om.add(u), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(u) === null && (a = l.createElement("link"), Oe(a, "link", e), we(a), l.head.appendChild(a)));
      }
    }
    function OI(e) {
      Ct.D(e), qh("dns-prefetch", e, null);
    }
    function qI(e, a) {
      Ct.C(e, a), qh("preconnect", e, a);
    }
    function zI(e, a, t) {
      Ct.L(e, a, t);
      var l = Du;
      if (l && e && a) {
        var u = 'link[rel="preload"][as="' + Ca(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (u += '[imagesrcset="' + Ca(t.imageSrcSet) + '"]', typeof t.imageSizes == "string" && (u += '[imagesizes="' + Ca(t.imageSizes) + '"]')) : u += '[href="' + Ca(e) + '"]';
        var o = u;
        switch (a) {
          case "style":
            o = Iu(e);
            break;
          case "script":
            o = ku(e);
        }
        if (!(va.has(o) || (e = ee({ rel: "preload", href: a === "image" && t && t.imageSrcSet ? void 0 : e, as: a }, t), va.set(o, e), l.querySelector(u) !== null || a === "style" && l.querySelector(_o(o)) || a === "script" && l.querySelector(Fo(o))))) {
          var f = l.createElement("link");
          Oe(f, "link", e), a === "style" && (f[Jf] = true, f.onload = f.onerror = function() {
            np(f);
          }), we(f), l.head.appendChild(f);
        }
      }
    }
    function UI(e, a) {
      Ct.m(e, a);
      var t = Du;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", u = 'link[rel="modulepreload"][as="' + Ca(l) + '"][href="' + Ca(e) + '"]', o = u;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            o = ku(e);
        }
        if (!va.has(o) && (e = ee({ rel: "modulepreload", href: e }, a), va.set(o, e), t.querySelector(u) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(Fo(o))) return;
          }
          l = t.createElement("link"), Oe(l, "link", e), we(l), t.head.appendChild(l);
        }
      }
    }
    function HI(e, a, t) {
      Ct.S(e, a, t);
      var l = Du;
      if (l && e) {
        var u = tu(l).hoistableStyles, o = Iu(e);
        a = a || "default";
        var f = u.get(o);
        if (!f) {
          var r = { loading: 0, preload: null };
          if (f = l.querySelector(_o(o))) r.loading = 5;
          else {
            e = ee({ rel: "stylesheet", href: e, "data-precedence": a }, t), (t = va.get(o)) && Jn(e, t);
            var d = f = l.createElement("link");
            we(d), Oe(d, "link", e), d._p = new Promise(function(s, c) {
              d.onload = s, d.onerror = c;
            }), d.addEventListener("load", function() {
              r.loading |= 1;
            }), d.addEventListener("error", function() {
              r.loading |= 2;
            }), r.loading |= 4, Ff(f, a, l);
          }
          f = { type: "stylesheet", instance: f, count: 1, state: r }, u.set(o, f);
        }
      }
    }
    function PI(e, a) {
      Ct.X(e, a);
      var t = Du;
      if (t && e) {
        var l = tu(t).hoistableScripts, u = ku(e), o = l.get(u);
        o || (o = t.querySelector(Fo(u)), o || (e = ee({ src: e, async: true }, a), (a = va.get(u)) && Wn(e, a), o = t.createElement("script"), we(o), Oe(o, "link", e), t.head.appendChild(o)), o = { type: "script", instance: o, count: 1, state: null }, l.set(u, o));
      }
    }
    function NI(e, a) {
      Ct.M(e, a);
      var t = Du;
      if (t && e) {
        var l = tu(t).hoistableScripts, u = ku(e), o = l.get(u);
        o || (o = t.querySelector(Fo(u)), o || (e = ee({ src: e, async: true, type: "module" }, a), (a = va.get(u)) && Wn(e, a), o = t.createElement("script"), we(o), Oe(o, "link", e), t.head.appendChild(o)), o = { type: "script", instance: o, count: 1, state: null }, l.set(u, o));
      }
    }
    function qm(e, a, t, l) {
      var u = (u = Pt.current) ? wo(u) : null;
      if (!u) throw Error(C(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (t = Iu(t.href), a = tu(u).hoistableStyles, l = a.get(t), l || (l = { type: "style", instance: null, count: 0, state: null }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = Iu(t.href);
            var o = tu(u).hoistableStyles, f = o.get(e);
            if (f || (u = u.ownerDocument || u, f = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, o.set(e, f), (o = u.querySelector(_o(e))) ? o._p || (f.instance = o, f.state.loading = 5) : (o = va.get(e), o || (o = { rel: "preload", as: "style", href: t.href, crossOrigin: t.crossOrigin, integrity: t.integrity, media: t.media, hrefLang: t.hrefLang, referrerPolicy: t.referrerPolicy }, va.set(e, o)), _I(u, e, o, f.state))), a && l === null) throw Error(C(528, ""));
            return f;
          }
          if (a && l !== null) throw Error(C(529, ""));
          return null;
        case "script":
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (t = ku(t), a = tu(u).hoistableScripts, l = a.get(t), l || (l = { type: "script", instance: null, count: 0, state: null }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(C(444, e));
      }
    }
    function Iu(e) {
      return 'href="' + Ca(e) + '"';
    }
    function _o(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function zh(e) {
      return ee({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function _I(e, a, t, l) {
      if (a = e.querySelector('link[rel="preload"][as="style"][' + a + "]")) {
        if (a[Jf] !== true) {
          l.loading = 1;
          return;
        }
      } else a = e.createElement("link"), a[Jf] = true, a.onload = a.onerror = np.bind(null, a), Oe(a, "link", t), we(a), e.head.appendChild(a);
      l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      });
    }
    function ku(e) {
      return '[src="' + Ca(e) + '"]';
    }
    function Fo(e) {
      return "script[async]" + e;
    }
    function zm(e, a, t) {
      if (a.count++, a.instance === null) switch (a.type) {
        case "style":
          var l = e.querySelector('style[data-href~="' + Ca(t.href) + '"]');
          if (l) return a.instance = l, we(l), l;
          var u = ee({}, t, { "data-href": t.href, "data-precedence": t.precedence, href: null, precedence: null });
          return l = (e.ownerDocument || e).createElement("style"), we(l), Oe(l, "style", u), Ff(l, t.precedence, e), a.instance = l;
        case "stylesheet":
          u = Iu(t.href);
          var o = e.querySelector(_o(u));
          if (o) return a.state.loading |= 4, a.instance = o, we(o), o;
          l = zh(t), (u = va.get(u)) && Jn(l, u), o = (e.ownerDocument || e).createElement("link"), we(o);
          var f = o;
          return f._p = new Promise(function(r, d) {
            f.onload = r, f.onerror = d;
          }), Oe(o, "link", l), a.state.loading |= 4, Ff(o, t.precedence, e), a.instance = o;
        case "script":
          return o = ku(t.src), (u = e.querySelector(Fo(o))) ? (a.instance = u, we(u), u) : (l = t, (u = va.get(o)) && (l = ee({}, t), Wn(l, u)), e = e.ownerDocument || e, u = e.createElement("script"), we(u), Oe(u, "link", l), e.head.appendChild(u), a.instance = u);
        case "void":
          return null;
        default:
          throw Error(C(443, a.type));
      }
      else a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, Ff(l, t.precedence, e));
      return a.instance;
    }
    function Ff(e, a, t) {
      for (var l = t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), u = l.length ? l[l.length - 1] : null, o = u, f = 0; f < l.length; f++) {
        var r = l[f];
        if (r.dataset.precedence === a) o = r;
        else if (o !== u) break;
      }
      o ? o.parentNode.insertBefore(e, o.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function Jn(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function Wn(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var Gf = null;
    function Um(e, a, t) {
      if (Gf === null) {
        var l = /* @__PURE__ */ new Map(), u = Gf = /* @__PURE__ */ new Map();
        u.set(t, l);
      } else u = Gf, l = u.get(t), l || (l = /* @__PURE__ */ new Map(), u.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), u = 0; u < t.length; u++) {
        var o = t[u];
        if (!(o[qo] || o[De] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
          var f = o.getAttribute(a) || "";
          f = e + f;
          var r = l.get(f);
          r ? r.push(o) : l.set(f, [o]);
        }
      }
      return l;
    }
    function $s(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(t, a === "title" ? e.querySelector("head > title") : null);
    }
    function FI(e, a, t) {
      if (t === 1 || a.itemProp != null) return false;
      switch (e) {
        case "meta":
        case "title":
          return true;
        case "style":
          if (typeof a.precedence != "string" || typeof a.href != "string" || a.href === "") break;
          return true;
        case "link":
          if (typeof a.rel != "string" || typeof a.href != "string" || a.href === "" || a.onLoad || a.onError) break;
          return a.rel === "stylesheet" ? (e = a.disabled, typeof a.precedence == "string" && e == null) : true;
        case "script":
          if (a.async && typeof a.async != "function" && typeof a.async != "symbol" && !a.onLoad && !a.onError && a.src && typeof a.src == "string") return true;
      }
      return false;
    }
    function Hm(e, a) {
      return e === "img" && a.src != null && a.src !== "" && a.onLoad == null && a.loading !== "lazy";
    }
    function Uh(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function Hh(e) {
      return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
    }
    function Pm(e, a) {
      typeof a.decode == "function" && (e.imgCount++, a.complete || (e.imgBytes += Hh(a), e.suspenseyImages.push(a)), e = XI.bind(e), a.decode().then(e, e));
    }
    function GI(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== false) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var u = Iu(l.href), o = a.querySelector(_o(u));
          if (o) {
            a = o._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Mo.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = o, we(o);
            return;
          }
          o = a.ownerDocument || a, l = zh(l), (u = va.get(u)) && Jn(l, u), o = o.createElement("link"), we(o);
          var f = o;
          f._p = new Promise(function(r, d) {
            f.onload = r, f.onerror = d;
          }), Oe(o, "link", l), t.instance = o;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Mo.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var Vf = 0;
    function VI(e, a) {
      return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        }, 6e4 + a);
        0 < e.imgBytes && Vf === 0 && (Vf = 62500 * dI());
        var u = setTimeout(function() {
          if (e.waitingForImages = false, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        }, (e.imgBytes > Vf ? 50 : 800) + a);
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(u);
        };
      } : null;
    }
    function Ph(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) Xf(e, e.stylesheets);
        else if (e.unsuspend) {
          var a = e.unsuspend;
          e.unsuspend = null, a();
        }
      }
    }
    function Mo() {
      this.count--, Ph(this);
    }
    function XI() {
      this.imgCount--, Ph(this);
    }
    var Sr = null;
    function Xf(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Sr = /* @__PURE__ */ new Map(), a.forEach(jI, e), Sr = null, Mo.call(e));
    }
    function jI(e, a) {
      if (!(a.state.loading & 4)) {
        var t = Sr.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), Sr.set(e, t);
          for (var u = e.querySelectorAll("link[data-precedence],style[data-precedence]"), o = 0; o < u.length; o++) {
            var f = u[o];
            (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (t.set(f.dataset.precedence, f), l = f);
          }
          l && t.set(null, l);
        }
        u = a.instance, f = u.getAttribute("data-precedence"), o = t.get(f) || l, o === l && t.set(null, u), t.set(f, u), this.count++, l = Mo.bind(this), u.addEventListener("load", l), u.addEventListener("error", l), o ? o.parentNode.insertBefore(u, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), a.state.loading |= 4;
      }
    }
    var yu = { $$typeof: Xa, Provider: null, Consumer: null, _currentValue: ml, _currentValue2: ml, _threadCount: 0 };
    function YI(e, a, t, l, u, o, f, r, d) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = gd(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = gd(0), this.hiddenUpdates = gd(null), this.identifierPrefix = l, this.onUncaughtError = u, this.onCaughtError = o, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Nh(e, a, t, l, u, o, f, r, d, s, c, L) {
      return e = new YI(e, a, t, f, d, s, c, L, r), a = 1, o === true && (a |= 24), o = Ke(3, null, null, a), e.current = o, o.stateNode = e, a = gn(), a.refCount++, e.pooledCache = a, a.refCount++, o.memoizedState = { element: l, isDehydrated: t, cache: a }, In(o), e;
    }
    function _h(e) {
      return e ? (e = Wl, e) : Wl;
    }
    function Fh(e, a, t, l, u, o) {
      u = _h(u), l.context === null ? l.context = u : l.pendingContext = u, l = _t(a), l.payload = { element: t }, o = o === void 0 ? null : o, o !== null && (l.callback = o), t = Ft(e, l, a), t !== null && (Je(t, e, a), oo(t, e, a));
    }
    function Nm(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function $n(e, a) {
      Nm(e, a), (e = e.alternate) && Nm(e, a);
    }
    function Gh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Rl(e, 67108864);
        a !== null && Je(a, e, 67108864), $n(e, 67108864);
      }
    }
    function _m(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = da();
        a = on(a);
        var t = Rl(e, a);
        t !== null && Je(t, e, a), $n(e, a);
      }
    }
    var vu = true;
    function ZI(e, a, t, l) {
      var u = B.T;
      B.T = null;
      var o = X.p;
      try {
        X.p = 2, ei(e, a, t, l);
      } finally {
        X.p = o, B.T = u;
      }
    }
    function QI(e, a, t, l) {
      var u = B.T;
      B.T = null;
      var o = X.p;
      try {
        X.p = 8, ei(e, a, t, l);
      } finally {
        X.p = o, B.T = u;
      }
    }
    function ei(e, a, t, l) {
      if (vu) {
        var u = en(l);
        if (u === null) _d(e, a, l, Ir, t), Fm(e, l);
        else if (JI(u, e, a, t, l)) l.stopPropagation();
        else if (Fm(e, l), a & 4 && -1 < KI.indexOf(e)) {
          for (; u !== null; ) {
            var o = Tu(u);
            if (o !== null) switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var f = dl(o.pendingLanes);
                  if (f !== 0) {
                    var r = o;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; f; ) {
                      var d = 1 << 31 - ra(f);
                      r.entanglements[1] |= d, f &= ~d;
                    }
                    $a(o), (V & 6) === 0 && (Lr = oa() + 500, No(0, false));
                  }
                }
                break;
              case 31:
              case 13:
                r = Rl(o, 2), r !== null && Je(r, o, 2), Ur(), $n(o, 2);
            }
            if (o = en(l), o === null && _d(e, a, l, Ir, t), o === u) break;
            u = o;
          }
          u !== null && l.stopPropagation();
        } else _d(e, a, l, null, t);
      }
    }
    function en(e) {
      return e = dn(e), ai(e);
    }
    var Ir = null;
    function ai(e) {
      if (Ir = null, e = il(e), e !== null) {
        var a = ko(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = Zm(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = Qm(a), e !== null) return e;
            e = null;
          } else if (t === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated) return a.tag === 3 ? a.stateNode.containerInfo : null;
            e = null;
          } else a !== e && (e = null);
        }
      }
      return Ir = e, null;
    }
    function Vh(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (nC()) {
            case ap:
              return 2;
            case tp:
              return 8;
            case Kf:
            case iC:
              return 32;
            case lp:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var an = false, jt = null, Yt = null, Zt = null, Ro = /* @__PURE__ */ new Map(), Do = /* @__PURE__ */ new Map(), Bt = [], KI = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Fm(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          jt = null;
          break;
        case "dragenter":
        case "dragleave":
          Yt = null;
          break;
        case "mouseover":
        case "mouseout":
          Zt = null;
          break;
        case "pointerover":
        case "pointerout":
          Ro.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Do.delete(a.pointerId);
      }
    }
    function Zu(e, a, t, l, u, o) {
      return e === null || e.nativeEvent !== o ? (e = { blockedOn: a, domEventName: t, eventSystemFlags: l, nativeEvent: o, targetContainers: [u] }, a !== null && (a = Tu(a), a !== null && Gh(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, u !== null && a.indexOf(u) === -1 && a.push(u), e);
    }
    function JI(e, a, t, l, u) {
      switch (a) {
        case "focusin":
          return jt = Zu(jt, e, a, t, l, u), true;
        case "dragenter":
          return Yt = Zu(Yt, e, a, t, l, u), true;
        case "mouseover":
          return Zt = Zu(Zt, e, a, t, l, u), true;
        case "pointerover":
          var o = u.pointerId;
          return Ro.set(o, Zu(Ro.get(o) || null, e, a, t, l, u)), true;
        case "gotpointercapture":
          return o = u.pointerId, Do.set(o, Zu(Do.get(o) || null, e, a, t, l, u)), true;
      }
      return false;
    }
    function Xh(e) {
      var a = il(e.target);
      if (a !== null) {
        var t = ko(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = Zm(t), a !== null) {
              e.blockedOn = a, pc(e.priority, function() {
                _m(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = Qm(t), a !== null) {
              e.blockedOn = a, pc(e.priority, function() {
                _m(t);
              });
              return;
            }
          } else if (a === 3 && t.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function jf(e) {
      if (e.blockedOn !== null) return false;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = en(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(t.type, t);
          us = l, t.target.dispatchEvent(l), us = null;
        } else return a = Tu(t), a !== null && Gh(a), e.blockedOn = t, false;
        a.shift();
      }
      return true;
    }
    function Gm(e, a, t) {
      jf(e) && t.delete(a);
    }
    function WI() {
      an = false, jt !== null && jf(jt) && (jt = null), Yt !== null && jf(Yt) && (Yt = null), Zt !== null && jf(Zt) && (Zt = null), Ro.forEach(Gm), Do.forEach(Gm);
    }
    function Tf(e, a) {
      e.blockedOn === a && (e.blockedOn = null, an || (an = true, Se.unstable_scheduleCallback(Se.unstable_NormalPriority, WI)));
    }
    var wf = null;
    function Vm(e) {
      wf !== e && (wf = e, Se.unstable_scheduleCallback(Se.unstable_NormalPriority, function() {
        wf === e && (wf = null);
        for (var a = 0; a < e.length; a += 3) {
          var t = e[a], l = e[a + 1], u = e[a + 2];
          if (typeof l != "function") {
            if (ai(l || t) === null) continue;
            break;
          }
          var o = Tu(t);
          o !== null && (e.splice(a, 3), a -= 3, Ss(o, { pending: true, data: u, method: t.method, action: l }, l, u));
        }
      }));
    }
    function bu(e) {
      function a(d) {
        return Tf(d, e);
      }
      jt !== null && Tf(jt, e), Yt !== null && Tf(Yt, e), Zt !== null && Tf(Zt, e), Ro.forEach(a), Do.forEach(a);
      for (var t = 0; t < Bt.length; t++) {
        var l = Bt[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < Bt.length && (t = Bt[0], t.blockedOn === null); ) Xh(t), t.blockedOn === null && Bt.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null) for (l = 0; l < t.length; l += 3) {
        var u = t[l], o = t[l + 1], f = u[$e] || null;
        if (typeof o == "function") f || Vm(t);
        else if (f) {
          var r = null;
          if (o && o.hasAttribute("formAction")) {
            if (u = o, f = o[$e] || null) r = f.formAction;
            else if (ai(u) !== null) continue;
          } else r = f.action;
          typeof r == "function" ? t[l + 1] = r : (t.splice(l, 3), l -= 3), Vm(t);
        }
      }
    }
    function jh() {
      function e(o) {
        o.canIntercept && o.info === "react-transition" && o.intercept({ handler: function() {
          return new Promise(function(f) {
            return u = f;
          });
        }, focusReset: "manual", scroll: "manual" });
      }
      function a() {
        u !== null && (u(), u = null), l || setTimeout(t, 20);
      }
      function t() {
        if (!l && !navigation.transition) {
          var o = navigation.currentEntry;
          o && o.url != null && navigation.navigate(o.url, { state: o.getState(), info: "react-transition", history: "replace" });
        }
      }
      if (typeof navigation == "object") {
        var l = false, u = null;
        return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", a), navigation.addEventListener("navigateerror", a), setTimeout(t, 100), function() {
          l = true, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", a), navigation.removeEventListener("navigateerror", a), u !== null && (u(), u = null);
        };
      }
    }
    function ti(e) {
      this._internalRoot = e;
    }
    Nr.prototype.render = ti.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(C(409));
      var t = a.current, l = da();
      Fh(t, l, e, a, null, null);
    };
    Nr.prototype.unmount = ti.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Fh(e.current, 2, null, e, null, null), Ur(), a[Au] = null;
      }
    };
    function Nr(e) {
      this._internalRoot = e;
    }
    Nr.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = sp();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < Bt.length && a !== 0 && a < Bt[t].priority; t++) ;
        Bt.splice(t, 0, e), t === 0 && Xh(e);
      }
    };
    var Xm = jm.version;
    if (Xm !== "19.3.1") throw Error(C(527, Xm, "19.3.1"));
    X.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0) throw typeof e.render == "function" ? Error(C(188)) : (e = Object.keys(e).join(","), Error(C(268, e)));
      return e = $g(a), e = e !== null ? Km(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var $I = { bundleType: 0, version: "19.3.1", rendererPackageName: "react-dom", currentDispatcherRef: B, reconcilerVersion: "19.3.1" };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (Qu = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Qu.isDisabled && Qu.supportsFiber)) try {
      Bo = Qu.inject($I), fa = Qu;
    } catch {
    }
    var Qu;
    _r.createRoot = function(e, a) {
      if (!Ym(e)) throw Error(C(299));
      var t = false, l = "", u = TL, o = wL, f = ML;
      return a != null && (a.unstable_strictMode === true && (t = true), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (o = a.onCaughtError), a.onRecoverableError !== void 0 && (f = a.onRecoverableError)), a = Nh(e, 1, false, null, null, t, l, null, u, o, f, jh), e[Au] = a.current, Yn(e), new ti(a);
    };
    _r.hydrateRoot = function(e, a, t) {
      if (!Ym(e)) throw Error(C(299));
      var l = false, u = "", o = TL, f = wL, r = ML, d = null;
      return t != null && (t.unstable_strictMode === true && (l = true), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (f = t.onCaughtError), t.onRecoverableError !== void 0 && (r = t.onRecoverableError), t.formState !== void 0 && (d = t.formState)), a = Nh(e, 1, true, a, t ?? null, l, u, d, o, f, r, jh), a.context = _h(null), t = a.current, l = da(), l = on(l), u = _t(l), u.callback = null, Ft(t, u, l), t = l, a.current.lanes = t, Oo(a, t), $a(a), e[Au] = a.current, Yn(e), new Nr(a);
    };
    _r.version = "19.3.1";
  });
  var Kh = Ha((Kv, Qh) => {
    "use strict";
    function Zh() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zh);
      } catch (e) {
        console.error(e);
      }
    }
    Zh(), Qh.exports = Yh();
  });
  var W = ae(de()), k = ae(Pu()), Ig = ae(Kh());
  var ca = ae(de());
  var Ie = ae(de(), 1);
  var Jh = ae(de(), 1), ey = Object.defineProperty, ui = (e, a) => ey(e, "name", { value: a, configurable: true });
  function li(e, a) {
    if (typeof e == "function") return e(a);
    e != null && (e.current = a);
  }
  ui(li, "setRef");
  function Wh(...e) {
    return (a) => {
      let t = false, l = e.map((u) => {
        let o = li(u, a);
        return !t && typeof o == "function" && (t = true), o;
      });
      if (t) return () => {
        for (let u = 0; u < l.length; u++) {
          let o = l[u];
          typeof o == "function" ? o() : li(e[u], null);
        }
      };
    };
  }
  ui(Wh, "composeRefs");
  function Bu(...e) {
    return Jh.useCallback(Wh(...e), e);
  }
  ui(Bu, "useComposedRefs");
  var Aa = ae(de(), 1), oi = ae(Pu(), 1), ay = Object.defineProperty, ba = (e, a) => ay(e, "name", { value: a, configurable: true });
  function ty(e, a) {
    let t = Aa.createContext(a);
    t.displayName = e + "Context";
    let l = ba((o) => {
      let { children: f, ...r } = o, d = Aa.useMemo(() => r, Object.values(r));
      return (0, oi.jsx)(t.Provider, { value: d, children: f });
    }, "Provider");
    l.displayName = e + "Provider";
    function u(o, f = {}) {
      let { optional: r = false } = f, d = Aa.useContext(t);
      if (d) return d;
      if (a !== void 0) return a;
      if (!r) throw new Error(`\`${o}\` must be used within \`${e}\``);
    }
    return ba(u, "useContext"), [l, u];
  }
  ba(ty, "createContext");
  function fi(e, a = []) {
    let t = [];
    function l(o, f) {
      let r = Aa.createContext(f);
      r.displayName = o + "Context";
      let d = t.length;
      t = [...t, f];
      let s = ba((L) => {
        let { scope: n, children: p, ...g } = L, y = n?.[e]?.[d] || r, b = Aa.useMemo(() => g, Object.values(g));
        return (0, oi.jsx)(y.Provider, { value: b, children: p });
      }, "Provider");
      s.displayName = o + "Provider";
      function c(L, n, p = {}) {
        let { optional: g = false } = p, y = n?.[e]?.[d] || r, b = Aa.useContext(y);
        if (b) return b;
        if (f !== void 0) return f;
        if (!g) throw new Error(`\`${L}\` must be used within \`${o}\``);
      }
      return ba(c, "useContext"), [s, c];
    }
    ba(l, "createContext");
    let u = ba(() => {
      let o = t.map((f) => Aa.createContext(f));
      return ba(function(r) {
        let d = r?.[e] || o;
        return Aa.useMemo(() => ({ [`__scope${e}`]: { ...r, [e]: d } }), [r, d]);
      }, "useScope");
    }, "createScope");
    return u.scopeName = e, [l, $h(u, ...a)];
  }
  ba(fi, "createContextScope");
  function $h(...e) {
    let a = e[0];
    if (e.length === 1) return a;
    let t = ba(() => {
      let l = e.map((u) => ({ useScope: u(), scopeName: u.scopeName }));
      return ba(function(o) {
        let f = l.reduce((r, { useScope: d, scopeName: s }) => {
          let L = d(o)[`__scope${s}`];
          return { ...r, ...L };
        }, {});
        return Aa.useMemo(() => ({ [`__scope${a.scopeName}`]: f }), [f]);
      }, "useComposedScopes");
    }, "createScope");
    return t.scopeName = a.scopeName, t;
  }
  ba($h, "composeContextScopes");
  var ri = !!(typeof window < "u" && window.document && window.document.createElement);
  var ly = Object.defineProperty, Eu = (e, a) => ly(e, "name", { value: a, configurable: true });
  function Go(e, a, { checkForDefaultPrevented: t = true } = {}) {
    return Eu(function(u) {
      if (e?.(u), t === false || !u || !u.defaultPrevented) return a?.(u);
    }, "handleEvent");
  }
  Eu(Go, "composeEventHandlers");
  function uy(e) {
    if (!ri) throw new Error("Cannot access window outside of the DOM");
    return e?.ownerDocument?.defaultView ?? window;
  }
  Eu(uy, "getOwnerWindow");
  function di(e) {
    if (!ri) throw new Error("Cannot access document outside of the DOM");
    return e?.ownerDocument ?? document;
  }
  Eu(di, "getOwnerDocument");
  function ex(e, a = false) {
    let { activeElement: t } = di(e);
    if (!t?.nodeName) return null;
    if (ax(t) && t.contentDocument) return ex(t.contentDocument.body, a);
    if (a) {
      let l = t.getAttribute("aria-activedescendant");
      if (l) {
        let u = di(t).getElementById(l);
        if (u) return u;
      }
    }
    return t;
  }
  Eu(ex, "getActiveElement");
  function ax(e) {
    return e.tagName === "IFRAME";
  }
  Eu(ax, "isFrame");
  var Ta = ae(de(), 1);
  var Ou = false;
  var oy = Object.defineProperty, fy = (e, a) => oy(e, "name", { value: a, configurable: true });
  function Vo(e, a) {
    if (Ou) {
      if (e) return;
      try {
        throw console.warn(a), new Error(a);
      } catch {
      }
    }
  }
  fy(Vo, "warning");
  var tx = ae(de(), 1), St = globalThis?.document ? tx.useLayoutEffect : () => {
  };
  var qa = ae(de(), 1);
  var qu = ae(de(), 1), ry = Object.defineProperty, dy = (e, a) => ry(e, "name", { value: a, configurable: true }), lx = qu[" useEffectEvent ".trim().toString()], ux = qu[" useInsertionEffect ".trim().toString()];
  function si(e) {
    if (typeof lx == "function") return lx(e);
    let a = qu.useRef(() => {
      throw new Error("Cannot call an event handler while rendering.");
    });
    return typeof ux == "function" ? ux(() => {
      a.current = e;
    }) : St(() => {
      a.current = e;
    }), qu.useMemo(() => ((...t) => a.current?.(...t)), []);
  }
  dy(si, "useEffectEvent");
  var sy = Object.defineProperty, Xo = (e, a) => sy(e, "name", { value: a, configurable: true }), ny = Ta[" useInsertionEffect ".trim().toString()] || St;
  function ni({ prop: e, defaultProp: a, onChange: t = Xo(() => {
  }, "onChange"), caller: l }) {
    let [u, o, f] = fx({ defaultProp: a, onChange: t }), r = e !== void 0, d = r ? e : u;
    if (Ou) {
      let c = Ta.useRef(e !== void 0);
      Ta.useEffect(() => {
        let L = c.current;
        Vo(L === r, `${l} is changing from ${L ? "controlled" : "uncontrolled"} to ${r ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), c.current = r;
      }, [r, l]);
    }
    let s = Ta.useCallback((c) => {
      if (r) {
        let L = rx(c) ? c(e) : c;
        L !== e && f.current?.(L);
      } else o(c);
    }, [r, e, o, f]);
    return [d, s];
  }
  Xo(ni, "useControllableState");
  function fx({ defaultProp: e, onChange: a }) {
    let [t, l] = Ta.useState(e), u = Ta.useRef(t), o = Ta.useRef(a);
    return ny(() => {
      o.current = a;
    }, [a]), Ta.useEffect(() => {
      u.current !== t && (o.current?.(t), u.current = t);
    }, [t, u]), [t, l, o];
  }
  Xo(fx, "useUncontrolledState");
  function rx(e) {
    return typeof e == "function";
  }
  Xo(rx, "isFunction");
  var ox = /* @__PURE__ */ Symbol("RADIX:SYNC_STATE");
  function iy(e, a, t, l) {
    let { prop: u, defaultProp: o, onChange: f, caller: r } = a, d = u !== void 0, s = si(f);
    if (Ou) {
      let b = qa.useRef(u !== void 0);
      qa.useEffect(() => {
        let m = b.current;
        Vo(m === d, `${r} is changing from ${m ? "controlled" : "uncontrolled"} to ${d ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), b.current = d;
      }, [d, r]);
    }
    let c = [{ ...t, state: o }];
    l && c.push(l);
    let [L, n] = qa.useReducer((b, m) => {
      if (m.type === ox) return { ...b, state: m.state };
      let i = e(b, m);
      return d && !Object.is(i.state, b.state) && s(i.state), i;
    }, ...c), p = L.state, g = qa.useRef(p);
    qa.useEffect(() => {
      g.current !== p && (g.current = p, d || s(p));
    }, [p, g, d]);
    let y = qa.useMemo(() => u !== void 0 ? { ...L, state: u } : L, [L, u]);
    return qa.useEffect(() => {
      d && !Object.is(u, L.state) && n({ type: ox, state: u });
    }, [u, L.state, d]), [y, n];
  }
  Xo(iy, "useControllableStateReducer");
  var my = ae(de(), 1), Fr = ae(de(), 1), cy = Object.defineProperty, ci = (e, a) => cy(e, "name", { value: a, configurable: true }), ii = false;
  function dx() {
    let [e, a] = Fr.useState(ii);
    return Fr.useEffect(() => {
      ii || (ii = true, a(true));
    }, []), e;
  }
  ci(dx, "useIsHydrated");
  var sx = my[" useSyncExternalStore ".trim().toString()];
  function nx() {
    return () => {
    };
  }
  ci(nx, "subscribe");
  function ix() {
    return sx(nx, () => true, () => false);
  }
  ci(ix, "useIsHydratedModern");
  var cx = typeof sx == "function" ? ix : dx;
  var mx = ae(de(), 1);
  var py = Object.defineProperty, Ly = (e, a) => py(e, "name", { value: a, configurable: true });
  function mi(e) {
    let [a, t] = mx.useState(void 0);
    return St(() => {
      if (e) {
        t({ width: e.offsetWidth, height: e.offsetHeight });
        let l = 0, u = new ResizeObserver((o) => {
          if (!Array.isArray(o) || !o.length) return;
          let f = o[0];
          window.cancelAnimationFrame(l), l = window.requestAnimationFrame(() => {
            let r, d;
            if ("borderBoxSize" in f) {
              let s = f.borderBoxSize, c = Array.isArray(s) ? s[0] : s;
              r = c.inlineSize, d = c.blockSize;
            } else r = e.offsetWidth, d = e.offsetHeight;
            t({ width: r, height: d });
          });
        });
        return u.observe(e, { box: "border-box" }), () => {
          window.cancelAnimationFrame(l), u.unobserve(e);
        };
      } else t(void 0);
    }, [e]), a;
  }
  Ly(mi, "useSize");
  var ze = ae(de(), 1);
  var px = ae(de(), 1), hy = Object.defineProperty, It = (e, a) => hy(e, "name", { value: a, configurable: true });
  function Lx(e, a) {
    return px.useReducer((t, l) => a[t][l] ?? t, e);
  }
  It(Lx, "useStateMachine");
  var hx = It((e) => {
    let { present: a, children: t } = e, l = xx(a), u = typeof t == "function" ? t({ present: l.isPresent }) : ze.Children.only(t), o = gx(l.ref, Cx(u));
    return typeof t == "function" || l.isPresent ? ze.cloneElement(u, { ref: o }) : null;
  }, "Presence");
  function xx(e) {
    let [a, t] = ze.useState(), l = ze.useRef(null), u = ze.useRef(e), o = ze.useRef("none"), f = ze.useRef(void 0), r = e ? "mounted" : "unmounted", [d, s] = Lx(r, { mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" }, unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" }, unmounted: { MOUNT: "mounted" } });
    return ze.useEffect(() => {
      d === "mounted" ? (o.current = f.current ?? zu(l.current), f.current = void 0) : o.current = "none";
    }, [d]), St(() => {
      let c = l.current, L = u.current;
      if (L !== e) {
        let p = o.current, g = zu(c);
        e ? (f.current = g, s("MOUNT")) : g === "none" || c?.display === "none" ? s("UNMOUNT") : s(L && p !== g ? "ANIMATION_OUT" : "UNMOUNT"), u.current = e;
      }
    }, [e, s]), St(() => {
      if (a) {
        let c, L = a.ownerDocument.defaultView ?? window, n = It((g) => {
          let b = zu(l.current).includes(CSS.escape(g.animationName));
          if (g.target === a && b && (s("ANIMATION_END"), !u.current)) {
            let m = a.style.animationFillMode;
            a.style.animationFillMode = "forwards", c = L.setTimeout(() => {
              a.style.animationFillMode === "forwards" && (a.style.animationFillMode = m);
            });
          }
        }, "handleAnimationEnd"), p = It((g) => {
          g.target === a && (o.current = zu(l.current));
        }, "handleAnimationStart");
        return a.addEventListener("animationstart", p), a.addEventListener("animationcancel", n), a.addEventListener("animationend", n), () => {
          L.clearTimeout(c), a.removeEventListener("animationstart", p), a.removeEventListener("animationcancel", n), a.removeEventListener("animationend", n);
        };
      } else s("ANIMATION_END");
    }, [a, s]), { isPresent: ["mounted", "unmountSuspended"].includes(d), ref: ze.useCallback((c) => {
      if (c) {
        let L = getComputedStyle(c);
        l.current = L, f.current = zu(L);
      } else l.current = null;
      t(c);
    }, []) };
  }
  It(xx, "usePresence");
  function pi(e, a) {
    if (typeof e == "function") return e(a);
    e != null && (e.current = a);
  }
  It(pi, "setRef");
  function gx(...e) {
    let a = ze.useRef(e);
    return a.current = e, ze.useCallback((t) => {
      let l = a.current, u = false, o = l.map((f) => {
        let r = pi(f, t);
        return !u && typeof r == "function" && (u = true), r;
      });
      if (u) return () => {
        for (let f = 0; f < o.length; f++) {
          let r = o[f];
          typeof r == "function" ? r() : pi(l[f], null);
        }
      };
    }, []);
  }
  It(gx, "useStableComposedRefs");
  function zu(e) {
    return e?.animationName || "none";
  }
  It(zu, "getAnimationName");
  function Cx(e) {
    let a = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, t = a && "isReactWarning" in a && a.isReactWarning;
    return t ? e.ref : (a = Object.getOwnPropertyDescriptor(e, "ref")?.get, t = a && "isReactWarning" in a && a.isReactWarning, t ? e.props.ref : e.props.ref || e.ref);
  }
  It(Cx, "getElementRef");
  var Dx = ae(de(), 1), kx = ae(md(), 1);
  var Ue = ae(de(), 1);
  var Sy = ae(de(), 1);
  var xy = Object.defineProperty, Sx = (e, a) => xy(e, "name", { value: a, configurable: true });
  function gy(e) {
    return !(!e || {}.toString.call(e) !== "[object Function]");
  }
  Sx(gy, "isFunction");
  function Li(e) {
    return typeof e == "object" && e !== null && "then" in e;
  }
  Sx(Li, "isPromiseLike");
  var Cy = Object.defineProperty, yx = (e, a) => Cy(e, "name", { value: a, configurable: true }), Ix = Sy[" use ".trim().toString()], Iy = /* @__PURE__ */ Symbol.for("react.lazy");
  function Gr(e) {
    return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Iy && "_payload" in e && Li(e._payload);
  }
  yx(Gr, "isLazyComponent");
  function hi(e) {
    let a = e;
    for (; Gr(a) && typeof Ix == "function"; ) a = Ix(a._payload);
    return a;
  }
  yx(hi, "useUnwrappedLazy");
  var yy = Object.defineProperty, et = (e, a) => yy(e, "name", { value: a, configurable: true }), vx = Ue[" use ".trim().toString()];
  function Vr(e) {
    let a = Ue.forwardRef((t, l) => {
      let { children: u, ...o } = t, f = null, r = false, d = [];
      u = hi(u), Ue.Children.forEach(u, (n) => {
        if (Mx(n)) {
          r = true;
          let p = n, g = "child" in p.props ? p.props.child : p.props.children;
          for (; Gr(g) && typeof vx == "function"; ) g = vx(g._payload);
          f = by(p, g), d.push(f?.props?.children);
        } else d.push(n);
      }), f ? f = Ue.cloneElement(f, void 0, d) : !r && Ue.Children.count(u) === 1 && Ue.isValidElement(u) && (f = u);
      let s = f ? wx(f) : void 0, c = Bu(l, s);
      if (!f) {
        if (u || u === 0) throw new Error(r ? Ty(e) : Ay(e));
        return u;
      }
      let L = Tx(o, f.props ?? {});
      return f.type !== Ue.Fragment && (L.ref = l ? c : s), Ue.cloneElement(f, L);
    });
    return a.displayName = `${e}.Slot`, a;
  }
  et(Vr, "createSlot");
  var bx = Vr("Slot"), Ax = /* @__PURE__ */ Symbol.for("radix.slottable");
  function vy(e) {
    let a = et((t) => "child" in t ? t.children(t.child) : t.children, "Slottable");
    return a.displayName = `${e}.Slottable`, a.__radixId = Ax, a;
  }
  et(vy, "createSlottable");
  var by = et((e, a) => "child" in e.props ? Ue.isValidElement(a) ? Ue.cloneElement(a, void 0, e.props.children(a.props.children)) : null : Ue.isValidElement(a) ? a : null, "getSlottableElementFromSlottable");
  function Tx(e, a) {
    let t = { ...a };
    for (let l in a) {
      let u = e[l], o = a[l];
      /^on[A-Z]/.test(l) ? u && o ? t[l] = (...r) => {
        let d = o(...r);
        return u(...r), d;
      } : u && (t[l] = u) : l === "style" ? t[l] = { ...u, ...o } : l === "className" ? t[l] = [u, o].filter(Boolean).join(" ") : l === "aria-describedby" && (t[l] = Rx(o, u));
    }
    return { ...e, ...t };
  }
  et(Tx, "mergeProps");
  function wx(e) {
    let a = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, t = a && "isReactWarning" in a && a.isReactWarning;
    return t ? e.ref : (a = Object.getOwnPropertyDescriptor(e, "ref")?.get, t = a && "isReactWarning" in a && a.isReactWarning, t ? e.props.ref : e.props.ref || e.ref);
  }
  et(wx, "getElementRef");
  function Mx(e) {
    return Ue.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Ax;
  }
  et(Mx, "isSlottable");
  function Rx(...e) {
    let a = /* @__PURE__ */ new Set();
    for (let t of e) if (typeof t == "string") for (let l of String(t).trim().split(/\s+/)) l && a.add(l);
    return a.size > 0 ? Array.from(a).join(" ") : void 0;
  }
  et(Rx, "concatAriaDescribedby");
  var Ay = et((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), Ty = et((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError");
  var Bx = ae(Pu(), 1), wy = Object.defineProperty, My = (e, a) => wy(e, "name", { value: a, configurable: true }), Ry = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"], Xr = Ry.reduce((e, a) => {
    let t = Vr(`Primitive.${a}`), l = Dx.forwardRef((u, o) => {
      let { asChild: f, ...r } = u, d = f ? t : a;
      return typeof window < "u" && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = true), (0, Bx.jsx)(d, { ...r, ref: o });
    });
    return l.displayName = `Primitive.${a}`, { ...e, [a]: l };
  }, {});
  function Dy(e, a) {
    e && kx.flushSync(() => e.dispatchEvent(a));
  }
  My(Dy, "dispatchDiscreteCustomEvent");
  var ia = ae(Pu(), 1), ky = Object.defineProperty, yt = (e, a) => ky(e, "name", { value: a, configurable: true }), xi = "Checkbox", [By, zb] = fi(xi), [Ey, gi] = By(xi);
  function Ex(e) {
    let { __scopeCheckbox: a, checked: t, children: l, defaultChecked: u, disabled: o, form: f, name: r, onCheckedChange: d, required: s, value: c = "on", internal_do_not_use_render: L } = e, [n, p] = ni({ prop: t, defaultProp: u ?? false, onChange: d, caller: xi }), [g, y] = Ie.useState(null), [b, m] = Ie.useState(null), [i, h] = Ie.useState(null), x = cx(), v = g ? !!f || !!g.closest("form") : !x, D = { checked: n, disabled: o, setChecked: p, control: g, setControl: y, name: r, form: f, value: c, userClick: i, onUserClick: h, required: s, defaultChecked: wa(u) ? false : u, isFormControl: v, bubbleInput: b, setBubbleInput: m };
    return (0, ia.jsx)(Ey, { scope: a, ...D, children: zx(L) ? L(D) : l });
  }
  yt(Ex, "CheckboxProvider");
  var Oy = "CheckboxTrigger", qy = Ie.forwardRef(yt(function({ __scopeCheckbox: a, onKeyDown: t, onClick: l, ...u }, o) {
    let { control: f, value: r, disabled: d, checked: s, required: c, setControl: L, setChecked: n, onUserClick: p, isFormControl: g, bubbleInput: y } = gi(Oy, a), b = Bu(o, L), m = Ie.useRef(s);
    return Ie.useEffect(() => {
      let i = f?.form;
      if (i) {
        let h = yt(() => n(m.current), "reset");
        return i.addEventListener("reset", h), () => i.removeEventListener("reset", h);
      }
    }, [f, n]), (0, ia.jsx)(Xr.button, { type: "button", role: "checkbox", "aria-checked": wa(s) ? "mixed" : s, "aria-required": c, "data-state": Ci(s), "data-disabled": d ? "" : void 0, disabled: d, value: r, ...u, ref: b, onKeyDown: Go(t, (i) => {
      i.key === "Enter" && i.preventDefault();
    }), onClick: Go(l, (i) => {
      let h = i.isPropagationStopped();
      p({ requestedChecked: wa(s) ? true : !s, hasConsumerStoppedPropagation: h }), n((x) => wa(x) ? true : !x), y && g && (h || i.stopPropagation());
    }) });
  }, "CheckboxTrigger")), Ox = Ie.forwardRef(yt(function(a, t) {
    let { __scopeCheckbox: l, name: u, checked: o, defaultChecked: f, required: r, disabled: d, value: s, onCheckedChange: c, form: L, ...n } = a;
    return (0, ia.jsx)(Ex, { __scopeCheckbox: l, checked: o, defaultChecked: f, disabled: d, required: r, onCheckedChange: c, name: u, form: L, value: s, internal_do_not_use_render: ({ isFormControl: p }) => (0, ia.jsxs)(ia.Fragment, { children: [(0, ia.jsx)(qy, { ...n, ref: t, __scopeCheckbox: l }), p && (0, ia.jsx)(Hy, { __scopeCheckbox: l })] }) });
  }, "Checkbox")), zy = "CheckboxIndicator", qx = Ie.forwardRef(yt(function(a, t) {
    let { __scopeCheckbox: l, forceMount: u, ...o } = a, f = gi(zy, l);
    return (0, ia.jsx)(hx, { present: u || wa(f.checked) || f.checked === true, children: (0, ia.jsx)(Xr.span, { "data-state": Ci(f.checked), "data-disabled": f.disabled ? "" : void 0, ...o, ref: t, style: { pointerEvents: "none", ...a.style } }) });
  }, "CheckboxIndicator")), Uy = "CheckboxBubbleInput", Hy = Ie.forwardRef(yt(function({ __scopeCheckbox: a, onClick: t, ...l }, u) {
    let { control: o, userClick: f, checked: r, defaultChecked: d, required: s, disabled: c, name: L, value: n, form: p, bubbleInput: g, setBubbleInput: y } = gi(Uy, a), b = Bu(u, y), m = mi(o), i = Ie.useRef(false), h = Ie.useRef(r), x = Ie.useRef(f), v = Ie.useRef(null);
    Ie.useEffect(() => {
      let A = g;
      if (!A) return;
      let S = window.HTMLInputElement.prototype, E = Object.getOwnPropertyDescriptor(S, "checked").set;
      if (!E) return;
      let ne = h.current !== r;
      h.current = r;
      let za = f !== null && f !== x.current;
      if (x.current = f, za) v.current = ne ? null : f, ne && (A.indeterminate = wa(r), E.call(A, wa(r) ? false : r)), A.dispatchEvent(new Event("click", { bubbles: !f.hasConsumerStoppedPropagation }));
      else if (ne) {
        let ol = v.current;
        v.current = null;
        let Ua = ol?.requestedChecked === r;
        i.current = true, A.indeterminate = wa(r), E.call(A, wa(r) ? false : r), A.dispatchEvent(new Event("click", { bubbles: !(Ua && ol.hasConsumerStoppedPropagation) })), i.current = false;
      }
    }, [g, r, f]);
    let D = Ie.useRef(wa(r) ? false : r);
    return (0, ia.jsx)(Xr.input, { type: "checkbox", "aria-hidden": true, defaultChecked: d ?? D.current, required: s, disabled: c, name: L, value: n, form: p, ...l, tabIndex: -1, ref: b, onClick: Go(t, (A) => {
      i.current && A.stopPropagation();
    }), style: { ...l.style, ...m, position: "absolute", pointerEvents: "none", opacity: 0, margin: 0, transform: "translateX(-100%)" } });
  }, "CheckboxBubbleInput"));
  function zx(e) {
    return typeof e == "function";
  }
  yt(zx, "isFunction");
  function wa(e) {
    return e === "indeterminate";
  }
  yt(wa, "isIndeterminate");
  function Ci(e) {
    return wa(e) ? "indeterminate" : e ? "checked" : "unchecked";
  }
  yt(Ci, "getState");
  var jr = ae(de(), 1);
  var Ux = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
  function Hx(e, a, t = []) {
    if (a == null) throw new Error("[lucide]: iconNode is required when icon name is used");
    return { name: Ux(e), size: 24, node: a, ...t.length > 0 ? { aliases: t } : {} };
  }
  var Px = (e) => {
    let a = "", t = false;
    for (let l of e) {
      if (l === "-" || l === "_" || l <= " ") {
        t = a.length > 0;
        continue;
      }
      a.length === 0 ? a += l.toLowerCase() : a += t ? l.toUpperCase() : l, t = false;
    }
    return a;
  };
  var Nx = (e) => {
    let a = Px(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };
  var Yo = ae(de(), 1);
  var jo = (...e) => {
    let a = /* @__PURE__ */ new Set();
    for (let t of e) if (typeof t == "string") for (let l of t.split(/\s+/)) l && a.add(l);
    return [...a].join(" ");
  };
  var kl = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" };
  function Si(e) {
    return e != null;
  }
  function _x(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (n) => t[n] ?? n, u = e.size ?? e.width ?? kl.width, o = e.size ?? e.height ?? kl.height, f = e.aliases?.filter((n) => typeof n == "string" && n.trim() !== "").map((n) => `lucide-${n}`) ?? [], r = [...e.name ? [`lucide-${e.name}`] : [], ...f], d = a.className?.split(" ").filter(Boolean) ?? [], s = a.includeDefaultClasses === false ? jo(...d) : jo("lucide", ...r, ...d), c = a.strokeWidth ?? kl["stroke-width"];
    if (a.absoluteStrokeWidth) {
      let n = Number(c) * Number(e.size ?? e.width ?? kl.width) / Number(a.size ?? a.width ?? kl.width);
      Number.isFinite(n) && (c = n);
    }
    return ["svg", { ...Object.entries(kl).reduce((n, [p, g]) => (n[l(p)] = g, n), {}), ..."color" in a && a.color && { [l("stroke")]: a.color }, ..."size" in a && Si(a.size) && { [l("width")]: a.size, [l("height")]: a.size }, ..."width" in a && Si(a.width) && { [l("width")]: a.width }, ..."height" in a && Si(a.height) && { [l("height")]: a.height }, [l("stroke-width")]: c, ...s && { [l("class")]: s }, [l("viewBox")]: `0 0 ${u} ${o}`, ...a.hasA11yProp === false ? { [l("aria-hidden")]: "true" } : {}, ..."attributes" in a && a.attributes }, e.node.map((n) => {
      let [p, g, y] = n, b = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...g } : g;
      return y ? [p, b, y] : [p, b];
    })];
  }
  function Fx(e, a = {}) {
    return _x(e, { ...a, attributeNames: { ...a.attributeNames, class: "className", "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin", "vector-effect": "vectorEffect" } });
  }
  var Gx = (e) => {
    if (e == null || typeof e != "object") return false;
    for (let a in e) if (Object.prototype.hasOwnProperty.call(e, a) && (a.startsWith("aria-") || a === "role" || a === "title") && e[a] != null) return true;
    return false;
  };
  var Uu = ae(de(), 1), Ny = (0, Uu.createContext)({});
  var Vx = () => (0, Uu.useContext)(Ny);
  var Xx = (0, Yo.forwardRef)(({ color: e, size: a, width: t, height: l, strokeWidth: u, absoluteStrokeWidth: o, nonScalingStroke: f, className: r = "", children: d, iconNode: s = [], icon: c = { node: s, aliases: [], size: 24 }, ...L }, n) => {
    let { size: p = 24, strokeWidth: g = 2, absoluteStrokeWidth: y = false, nonScalingStroke: b = false, color: m = "currentColor", className: i = "" } = Vx() ?? {}, h = Gx(L), [x, v, D = []] = Fx(c, { color: e ?? m, width: t ?? a ?? p, height: l ?? a ?? p, strokeWidth: u ?? g, absoluteStrokeWidth: o ?? y, nonScalingStroke: f ?? b, className: jo(i, r), hasA11yProp: h, attributes: L });
    return (0, Yo.createElement)(x, { ref: n, ...v }, [...D.map(([A, S]) => (0, Yo.createElement)(A, S)), ...Array.isArray(d) ? d : [d]]);
  });
  function jx(e, a = [], t = []) {
    let l = typeof e == "string" ? Hx(e, a, t) : e, u = (0, jr.forwardRef)(({ className: o, ...f }, r) => (0, jr.createElement)(Xx, { ref: r, icon: l, className: o, ...f }));
    return l.name && (u.displayName = Nx(l.name)), u;
  }
  var Yx = { name: "check", size: 24, node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]] };
  Yx.node;
  var Zo = jx(Yx);
  function Zx(e) {
    var a, t, l = "";
    if (typeof e == "string" || typeof e == "number") l += e;
    else if (typeof e == "object") if (Array.isArray(e)) {
      var u = e.length;
      for (a = 0; a < u; a++) e[a] && (t = Zx(e[a])) && (l && (l += " "), l += t);
    } else for (t in e) e[t] && (l && (l += " "), l += t);
    return l;
  }
  function Yr() {
    for (var e, a, t = 0, l = "", u = arguments.length; t < u; t++) (e = arguments[t]) && (a = Zx(e)) && (l && (l += " "), l += a);
    return l;
  }
  var Qx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Kx = Yr, Jx = (e, a) => (t) => {
    var l;
    if (a?.variants == null) return Kx(e, t?.class, t?.className);
    let { variants: u, defaultVariants: o } = a, f = Object.keys(u).map((s) => {
      let c = t?.[s], L = o?.[s];
      if (c === null) return null;
      let n = Qx(c) || Qx(L);
      return u[s][n];
    }), r = t && Object.entries(t).reduce((s, c) => {
      let [L, n] = c;
      return n === void 0 || (s[L] = n), s;
    }, {}), d = a == null || (l = a.compoundVariants) === null || l === void 0 ? void 0 : l.reduce((s, c) => {
      let { class: L, className: n, ...p } = c;
      return Object.entries(p).every((g) => {
        let [y, b] = g;
        return Array.isArray(b) ? b.includes({ ...o, ...r }[y]) : { ...o, ...r }[y] === b;
      }) ? [...s, L, n] : s;
    }, []);
    return Kx(e, f, d, t?.class, t?.className);
  };
  var _y = (e, a) => {
    let t = new Array(e.length + a.length);
    for (let l = 0; l < e.length; l++) t[l] = e[l];
    for (let l = 0; l < a.length; l++) t[e.length + l] = a[l];
    return t;
  }, Fy = (e, a) => ({ classGroupId: e, validator: a }), ag = (e = /* @__PURE__ */ new Map(), a = null, t) => ({ nextPart: e, validators: a, classGroupId: t });
  var Wx = [], Gy = "arbitrary..", Vy = (e) => {
    let a = jy(e), { conflictingClassGroups: t, conflictingClassGroupModifiers: l } = e;
    return { getClassGroupId: (f) => {
      if (f.startsWith("[") && f.endsWith("]")) return Xy(f);
      let r = f.split("-"), d = r[0] === "" && r.length > 1 ? 1 : 0;
      return tg(r, d, a);
    }, getConflictingClassGroupIds: (f, r) => {
      if (r) {
        let d = l[f], s = t[f];
        return d ? s ? _y(s, d) : d : s || Wx;
      }
      return t[f] || Wx;
    } };
  }, tg = (e, a, t) => {
    if (e.length - a === 0) return t.classGroupId;
    let u = e[a], o = t.nextPart.get(u);
    if (o) {
      let s = tg(e, a + 1, o);
      if (s) return s;
    }
    let f = t.validators;
    if (f === null) return;
    let r = a === 0 ? e.join("-") : e.slice(a).join("-"), d = f.length;
    for (let s = 0; s < d; s++) {
      let c = f[s];
      if (c.validator(r)) return c.classGroupId;
    }
  }, Xy = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
    let a = e.slice(1, -1), t = a.indexOf(":"), l = a.slice(0, t);
    return l ? Gy + l : void 0;
  })(), jy = (e) => {
    let { theme: a, classGroups: t } = e;
    return Yy(t, a);
  }, Yy = (e, a) => {
    let t = ag();
    for (let l in e) {
      let u = e[l];
      yi(u, t, l, a);
    }
    return t;
  }, yi = (e, a, t, l) => {
    let u = e.length;
    for (let o = 0; o < u; o++) {
      let f = e[o];
      Zy(f, a, t, l);
    }
  }, Zy = (e, a, t, l) => {
    if (typeof e == "string") {
      Qy(e, a, t);
      return;
    }
    if (typeof e == "function") {
      Ky(e, a, t, l);
      return;
    }
    Jy(e, a, t, l);
  }, Qy = (e, a, t) => {
    let l = e === "" ? a : lg(a, e);
    l.classGroupId = t;
  }, Ky = (e, a, t, l) => {
    if (Wy(e)) {
      yi(e(l), a, t, l);
      return;
    }
    a.validators === null && (a.validators = []), a.validators.push(Fy(t, e));
  }, Jy = (e, a, t, l) => {
    let u = Object.entries(e), o = u.length;
    for (let f = 0; f < o; f++) {
      let [r, d] = u[f];
      yi(d, lg(a, r), t, l);
    }
  }, lg = (e, a) => {
    let t = e, l = a.split("-"), u = l.length;
    for (let o = 0; o < u; o++) {
      let f = l[o], r = t.nextPart.get(f);
      r || (r = ag(), t.nextPart.set(f, r)), t = r;
    }
    return t;
  }, Wy = (e) => "isThemeGetter" in e && e.isThemeGetter === true, $y = (e) => {
    if (e < 1) return { get: () => {
    }, set: () => {
    } };
    let a = 0, t = /* @__PURE__ */ Object.create(null), l = /* @__PURE__ */ Object.create(null), u = (o, f) => {
      t[o] = f, a++, a > e && (a = 0, l = t, t = /* @__PURE__ */ Object.create(null));
    };
    return { get(o) {
      let f = t[o];
      if (f !== void 0) return f;
      if ((f = l[o]) !== void 0) return u(o, f), f;
    }, set(o, f) {
      o in t ? t[o] = f : u(o, f);
    } };
  };
  var ev = [], $x = (e, a, t, l, u) => ({ modifiers: e, hasImportantModifier: a, baseClassName: t, maybePostfixModifierPosition: l, isExternal: u }), av = (e) => {
    let { prefix: a, experimentalParseClassName: t } = e, l = (u) => {
      let o = [], f = 0, r = 0, d = 0, s, c = u.length;
      for (let b = 0; b < c; b++) {
        let m = u[b];
        if (f === 0 && r === 0) {
          if (m === ":") {
            o.push(u.slice(d, b)), d = b + 1;
            continue;
          }
          if (m === "/") {
            s = b;
            continue;
          }
        }
        if (m === "[") f++;
        else if (m === "]") f--;
        else if (m === "(") r++;
        else if (m === ")") r--;
        else if (m === "\\") b++;
        else if (m === '"' || m === "'") for (; ++b < c; ) {
          let i = u[b];
          if (i === "\\") b++;
          else if (i === m) break;
        }
      }
      let L = o.length === 0 ? u : u.slice(d), n = L, p = false;
      L.endsWith("!") ? (n = L.slice(0, -1), p = true) : L.startsWith("!") && (n = L.slice(1), p = true);
      let g = p && L.startsWith("!") ? 1 : 0, y = s && s > d ? s - d - g : void 0;
      return $x(o, p, n, y);
    };
    if (a) {
      let u = a + ":", o = l;
      l = (f) => f.startsWith(u) ? o(f.slice(u.length)) : $x(ev, false, f, void 0, true);
    }
    if (t) {
      let u = l;
      l = (o) => t({ className: o, parseClassName: u });
    }
    return l;
  }, tv = (e) => {
    let a = /* @__PURE__ */ new Map();
    return e.orderSensitiveModifiers.forEach((t, l) => {
      a.set(t, 1e6 + l);
    }), (t) => {
      let l = [], u = [];
      for (let o = 0; o < t.length; o++) {
        let f = t[o], r = f[0] === "[", d = a.has(f);
        r || d ? (u.length > 0 && (u.sort(), l.push(...u), u = []), l.push(f)) : u.push(f);
      }
      return u.length > 0 && (u.sort(), l.push(...u)), l;
    };
  }, lv = (e) => ({ cache: $y(e.cacheSize), parseClassName: av(e), sortModifiers: tv(e), postfixLookupClassGroupIds: uv(e), ...Vy(e) }), uv = (e) => {
    let a = /* @__PURE__ */ Object.create(null), t = e.postfixLookupClassGroups;
    if (t) for (let l = 0; l < t.length; l++) a[t[l]] = true;
    return a;
  }, ov = /\s+/, fv = (e, a) => {
    let { parseClassName: t, getClassGroupId: l, getConflictingClassGroupIds: u, sortModifiers: o, postfixLookupClassGroupIds: f } = a, r = [], d = e.trim().split(ov), s = "";
    for (let c = d.length - 1; c >= 0; c -= 1) {
      let L = d[c], { isExternal: n, modifiers: p, hasImportantModifier: g, baseClassName: y, maybePostfixModifierPosition: b } = t(L);
      if (n) {
        s = L + (s.length > 0 ? " " + s : s);
        continue;
      }
      let m = !!b, i;
      if (m) {
        let A = y.substring(0, b);
        i = l(A);
        let S = i && f[i] ? l(y) : void 0;
        S && S !== i && (i = S, m = false);
      } else i = l(y);
      if (!i) {
        if (!m) {
          s = L + (s.length > 0 ? " " + s : s);
          continue;
        }
        if (i = l(y), !i) {
          s = L + (s.length > 0 ? " " + s : s);
          continue;
        }
        m = false;
      }
      let h = p.length === 0 ? "" : p.length === 1 ? p[0] : o(p).join(":"), x = g ? h + "!" : h, v = x + i;
      if (r.indexOf(v) > -1) continue;
      r.push(v);
      let D = u(i, m);
      for (let A = 0; A < D.length; ++A) {
        let S = D[A];
        r.push(x + S);
      }
      s = L + (s.length > 0 ? " " + s : s);
    }
    return s;
  }, rv = (...e) => {
    let a = 0, t, l, u = "";
    for (; a < e.length; ) (t = e[a++]) && (l = ug(t)) && (u && (u += " "), u += l);
    return u;
  }, ug = (e) => {
    if (typeof e == "string") return e;
    let a, t = "";
    for (let l = 0; l < e.length; l++) e[l] && (a = ug(e[l])) && (t && (t += " "), t += a);
    return t;
  }, dv = (e, ...a) => {
    let t, l, u, o, f = (d) => {
      let s = a.reduce((c, L) => L(c), e());
      return t = lv(s), l = t.cache.get, u = t.cache.set, o = r, r(d);
    }, r = (d) => {
      let s = l(d);
      if (s) return s;
      let c = fv(d, t);
      return u(d, c), c;
    };
    return o = f, (...d) => o(rv(...d));
  }, sv = [], ye = (e) => {
    let a = (t) => t[e] || sv;
    return a.isThemeGetter = true, a.themeKey = e, a;
  }, og = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, fg = /^\((?:(\w[\w-]*):)?(.+)\)$/i, nv = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, iv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, cv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, mv = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, rg = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, pv = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Lv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, hv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, tl = (e) => nv.test(e), U = (e) => !!e && !Number.isNaN(Number(e)), at = (e) => !!e && Number.isInteger(Number(e)), Ii = (e) => e.endsWith("%") && U(e.slice(0, -1)), vt = (e) => iv.test(e), dg = () => true, xv = (e) => (cv.test(e) || mv.test(e)) && !rg.test(e), gv = (e) => pv.test(e) && !rg.test(e), vi = () => false, Cv = (e) => Lv.test(e), Sv = (e) => hv.test(e), Iv = (e) => !w(e) && !M(e), yv = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), vv = (e) => bt(e, ig, vi), w = (e) => og.test(e), Bl = (e) => bt(e, cg, xv), bv = (e) => bt(e, mg, gv), Av = (e) => bt(e, qv, U), Tv = (e) => bt(e, Lg, dg), wv = (e) => bt(e, pg, vi), Mv = (e) => bt(e, sg, vi), Rv = (e) => bt(e, ng, Sv), Zr = (e) => bt(e, hg, Cv), M = (e) => fg.test(e), Hu = (e) => ll(e, cg), Dv = (e) => ll(e, mg, true), kv = (e) => ll(e, pg), eg = (e) => ll(e, sg), Bv = (e) => ll(e, ig), Ev = (e) => ll(e, ng), Qr = (e) => ll(e, hg, true), Ov = (e) => ll(e, Lg, true), bt = (e, a, t) => {
    let l = og.exec(e);
    return l ? l[1] ? a(l[1]) : t(l[2]) : false;
  }, ll = (e, a, t = false) => {
    let l = fg.exec(e);
    return l ? l[1] ? a(l[1]) : t : false;
  }, sg = (e) => e === "position" || e === "percentage", ng = (e) => e === "image" || e === "url", ig = (e) => e === "length" || e === "size" || e === "bg-size", cg = (e) => e === "length", mg = (e) => e !== "color", qv = (e) => e === "number", pg = (e) => e === "family-name", Lg = (e) => e === "number" || e === "weight", hg = (e) => e === "shadow";
  var zv = () => {
    let e = ye("color"), a = ye("font"), t = ye("text"), l = ye("font-weight"), u = ye("tracking"), o = ye("leading"), f = ye("breakpoint"), r = ye("container"), d = ye("spacing"), s = ye("radius"), c = ye("shadow"), L = ye("inset-shadow"), n = ye("text-shadow"), p = ye("drop-shadow"), g = ye("blur"), y = ye("perspective"), b = ye("aspect"), m = ye("ease"), i = ye("animate"), h = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], x = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"], v = () => [...x(), M, w], D = () => ["auto", "hidden", "clip", "visible", "scroll"], A = () => ["auto", "contain", "none"], S = () => [M, w, d], z = () => [tl, "full", "auto", ...S()], E = () => [at, "none", "subgrid", M, w], ne = () => ["auto", { span: ["full", at, M, w] }, at, M, w], za = () => [at, "auto", M, w], ol = () => ["auto", "min", "max", "fr", U, M, w], Ua = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], tt = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], I = () => ["auto", ...S()], R = () => [tl, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...S()], _ = () => [r, tl, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...S()], me = () => [tl, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...S()], T = () => [e, M, w], ma = () => [...x(), eg, Mv, { position: [M, w] }], K = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }], Ma = () => ["auto", "cover", "contain", Bv, vv, { size: [M, w] }], lt = () => [Ii, Hu, Bl], ve = () => ["", "none", "full", s, M, w], _e = () => ["", U, Hu, Bl], Ko = () => ["solid", "dashed", "dotted", "double"], Ai = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], be = () => [U, Ii, Dv, bv], Ti = () => ["", "none", g, M, w], Jo = () => ["none", U, M, w], Wo = () => ["none", U, M, w], Jr = () => [U, M, w], $o = () => [tl, "full", ...S()];
    return { cacheSize: 500, theme: { animate: ["spin", "ping", "pulse", "bounce"], aspect: ["video"], blur: [vt], breakpoint: [vt], color: [dg], container: [vt], "drop-shadow": [vt], ease: ["in", "out", "in-out"], font: [Iv], "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"], "inset-shadow": [vt], leading: ["none", "tight", "snug", "normal", "relaxed", "loose"], perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"], radius: [vt], shadow: [vt], spacing: ["px", U], text: [vt], "text-shadow": [vt], tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"] }, classGroups: { aspect: [{ aspect: ["auto", "square", tl, w, M, b] }], container: ["container"], "container-type": [{ "@container": ["", "normal", "size", M, w] }], "container-named": [yv], columns: [{ columns: [U, "auto", w, M, r] }], "break-after": [{ "break-after": h() }], "break-before": [{ "break-before": h() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], sr: ["sr-only"], "not-sr": ["not-sr-only"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], contain: [{ contain: ["none", "content", "strict", M, w] }], "contain-size": [{ contain: ["size", "inline-size"] }], "contain-layout": ["contain-layout"], "contain-paint": ["contain-paint"], "contain-style": ["contain-style"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: v() }], overflow: [{ overflow: D() }], "overflow-x": [{ "overflow-x": D() }], "overflow-y": [{ "overflow-y": D() }], overscroll: [{ overscroll: A() }], "overscroll-x": [{ "overscroll-x": A() }], "overscroll-y": [{ "overscroll-y": A() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: z() }], "inset-x": [{ "inset-x": z() }], "inset-y": [{ "inset-y": z() }], start: [{ "inset-s": z(), start: z() }], end: [{ "inset-e": z(), end: z() }], "inset-bs": [{ "inset-bs": z() }], "inset-be": [{ "inset-be": z() }], top: [{ top: z() }], right: [{ right: z() }], bottom: [{ bottom: z() }], left: [{ left: z() }], visibility: ["visible", "invisible", "collapse"], z: [{ z: [at, "auto", M, w] }], basis: [{ basis: [tl, "full", "auto", r, ...S()] }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }], flex: [{ flex: [U, tl, "auto", "initial", "none", M, w] }], grow: [{ grow: ["", U, M, w] }], shrink: [{ shrink: ["", U, M, w] }], order: [{ order: [at, "first", "last", "none", M, w] }], "grid-cols": [{ "grid-cols": E() }], "col-start-end": [{ col: ne() }], "col-start": [{ "col-start": za() }], "col-end": [{ "col-end": za() }], "grid-rows": [{ "grid-rows": E() }], "row-start-end": [{ row: ne() }], "row-start": [{ "row-start": za() }], "row-end": [{ "row-end": za() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ol() }], "auto-rows": [{ "auto-rows": ol() }], gap: [{ gap: S() }], "gap-x": [{ "gap-x": S() }], "gap-y": [{ "gap-y": S() }], "justify-content": [{ justify: [...Ua(), "normal"] }], "justify-items": [{ "justify-items": [...tt(), "normal"] }], "justify-self": [{ "justify-self": ["auto", ...tt()] }], "align-content": [{ content: ["normal", ...Ua()] }], "align-items": [{ items: [...tt(), { baseline: ["", "last"] }] }], "align-self": [{ self: ["auto", ...tt(), { baseline: ["", "last"] }] }], "place-content": [{ "place-content": Ua() }], "place-items": [{ "place-items": [...tt(), "baseline"] }], "place-self": [{ "place-self": ["auto", ...tt()] }], p: [{ p: S() }], px: [{ px: S() }], py: [{ py: S() }], ps: [{ ps: S() }], pe: [{ pe: S() }], pbs: [{ pbs: S() }], pbe: [{ pbe: S() }], pt: [{ pt: S() }], pr: [{ pr: S() }], pb: [{ pb: S() }], pl: [{ pl: S() }], m: [{ m: I() }], mx: [{ mx: I() }], my: [{ my: I() }], ms: [{ ms: I() }], me: [{ me: I() }], mbs: [{ mbs: I() }], mbe: [{ mbe: I() }], mt: [{ mt: I() }], mr: [{ mr: I() }], mb: [{ mb: I() }], ml: [{ ml: I() }], "space-x": [{ "space-x": S() }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": S() }], "space-y-reverse": ["space-y-reverse"], size: [{ size: R() }], "inline-size": [{ inline: ["auto", ..._()] }], "min-inline-size": [{ "min-inline": ["auto", ..._()] }], "max-inline-size": [{ "max-inline": ["none", ..._()] }], "block-size": [{ block: ["auto", ...me()] }], "min-block-size": [{ "min-block": ["auto", ...me()] }], "max-block-size": [{ "max-block": ["none", ...me()] }], w: [{ w: [r, "screen", ...R()] }], "min-w": [{ "min-w": [r, "screen", "none", ...R()] }], "max-w": [{ "max-w": [r, "screen", "none", "prose", { screen: [f] }, ...R()] }], h: [{ h: ["screen", "lh", ...R()] }], "min-h": [{ "min-h": ["screen", "lh", "none", ...R()] }], "max-h": [{ "max-h": ["screen", "lh", "none", ...R()] }], "font-size": [{ text: ["base", t, Hu, Bl] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: [l, Ov, Tv] }], "font-stretch": [{ "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Ii, M, w] }], "font-family": [{ font: [kv, wv, a] }], "font-features": [{ "font-features": [M, w] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: [u, M, w] }], "line-clamp": [{ "line-clamp": [U, "none", M, w] }], leading: [{ leading: ["none", o, ...S()] }], "list-image": [{ "list-image": ["none", M, w] }], "list-style-position": [{ list: ["inside", "outside"] }], "list-style-type": [{ list: ["disc", "decimal", "none", M, w] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "placeholder-color": [{ placeholder: T() }], "text-color": [{ text: T() }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...Ko(), "wavy"] }], "text-decoration-thickness": [{ decoration: [U, "from-font", "auto", Hu, eg, Bl] }], "text-decoration-color": [{ decoration: T() }], "underline-offset": [{ "underline-offset": [U, "auto", M, w] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["text-ellipsis", "text-clip"], truncate: ["truncate"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: S() }], "tab-size": [{ tab: [at, M, w] }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", M, w] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], wrap: [{ wrap: ["break-word", "anywhere", "normal"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", M, w] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: ma() }], "bg-repeat": [{ bg: K() }], "bg-size": [{ bg: Ma() }], "bg-image": [{ bg: ["none", { linear: [{ to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, at, M, w], radial: ["", M, w], conic: ["", at, M, w] }, Ev, Rv] }], "bg-color": [{ bg: T() }], "gradient-from-pos": [{ from: lt() }], "gradient-via-pos": [{ via: lt() }], "gradient-to-pos": [{ to: lt() }], "gradient-from": [{ from: T() }], "gradient-via": [{ via: T() }], "gradient-to": [{ to: T() }], rounded: [{ rounded: ve() }], "rounded-s": [{ "rounded-s": ve() }], "rounded-e": [{ "rounded-e": ve() }], "rounded-t": [{ "rounded-t": ve() }], "rounded-r": [{ "rounded-r": ve() }], "rounded-b": [{ "rounded-b": ve() }], "rounded-l": [{ "rounded-l": ve() }], "rounded-ss": [{ "rounded-ss": ve() }], "rounded-se": [{ "rounded-se": ve() }], "rounded-ee": [{ "rounded-ee": ve() }], "rounded-es": [{ "rounded-es": ve() }], "rounded-tl": [{ "rounded-tl": ve() }], "rounded-tr": [{ "rounded-tr": ve() }], "rounded-br": [{ "rounded-br": ve() }], "rounded-bl": [{ "rounded-bl": ve() }], "border-w": [{ border: _e() }], "border-w-x": [{ "border-x": _e() }], "border-w-y": [{ "border-y": _e() }], "border-w-s": [{ "border-s": _e() }], "border-w-e": [{ "border-e": _e() }], "border-w-bs": [{ "border-bs": _e() }], "border-w-be": [{ "border-be": _e() }], "border-w-t": [{ "border-t": _e() }], "border-w-r": [{ "border-r": _e() }], "border-w-b": [{ "border-b": _e() }], "border-w-l": [{ "border-l": _e() }], "divide-x": [{ "divide-x": _e() }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": _e() }], "divide-y-reverse": ["divide-y-reverse"], "border-style": [{ border: [...Ko(), "hidden", "none"] }], "divide-style": [{ divide: [...Ko(), "hidden", "none"] }], "border-color": [{ border: T() }], "border-color-x": [{ "border-x": T() }], "border-color-y": [{ "border-y": T() }], "border-color-s": [{ "border-s": T() }], "border-color-e": [{ "border-e": T() }], "border-color-bs": [{ "border-bs": T() }], "border-color-be": [{ "border-be": T() }], "border-color-t": [{ "border-t": T() }], "border-color-r": [{ "border-r": T() }], "border-color-b": [{ "border-b": T() }], "border-color-l": [{ "border-l": T() }], "divide-color": [{ divide: T() }], "outline-style": [{ outline: [...Ko(), "none", "hidden"] }], "outline-offset": [{ "outline-offset": [U, M, w] }], "outline-w": [{ outline: ["", U, Hu, Bl] }], "outline-color": [{ outline: T() }], shadow: [{ shadow: ["", "inner", "none", c, Qr, Zr] }], "shadow-color": [{ shadow: T() }], "inset-shadow": [{ "inset-shadow": ["none", L, Qr, Zr] }], "inset-shadow-color": [{ "inset-shadow": T() }], "ring-w": [{ ring: _e() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: T() }], "ring-offset-w": [{ "ring-offset": [U, Bl] }], "ring-offset-color": [{ "ring-offset": T() }], "inset-ring-w": [{ "inset-ring": _e() }], "inset-ring-color": [{ "inset-ring": T() }], "text-shadow": [{ "text-shadow": ["none", n, Qr, Zr] }], "text-shadow-color": [{ "text-shadow": T() }], opacity: [{ opacity: [U, M, w] }], "mix-blend": [{ "mix-blend": [...Ai(), "plus-darker", "plus-lighter"] }], "bg-blend": [{ "bg-blend": Ai() }], "mask-clip": [{ "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"] }, "mask-no-clip"], "mask-composite": [{ mask: ["add", "subtract", "intersect", "exclude"] }], "mask-image-linear-pos": [{ "mask-linear": [U, M, w] }], "mask-image-linear-from-pos": [{ "mask-linear-from": be() }], "mask-image-linear-to-pos": [{ "mask-linear-to": be() }], "mask-image-linear-from-color": [{ "mask-linear-from": T() }], "mask-image-linear-to-color": [{ "mask-linear-to": T() }], "mask-image-t-from-pos": [{ "mask-t-from": be() }], "mask-image-t-to-pos": [{ "mask-t-to": be() }], "mask-image-t-from-color": [{ "mask-t-from": T() }], "mask-image-t-to-color": [{ "mask-t-to": T() }], "mask-image-r-from-pos": [{ "mask-r-from": be() }], "mask-image-r-to-pos": [{ "mask-r-to": be() }], "mask-image-r-from-color": [{ "mask-r-from": T() }], "mask-image-r-to-color": [{ "mask-r-to": T() }], "mask-image-b-from-pos": [{ "mask-b-from": be() }], "mask-image-b-to-pos": [{ "mask-b-to": be() }], "mask-image-b-from-color": [{ "mask-b-from": T() }], "mask-image-b-to-color": [{ "mask-b-to": T() }], "mask-image-l-from-pos": [{ "mask-l-from": be() }], "mask-image-l-to-pos": [{ "mask-l-to": be() }], "mask-image-l-from-color": [{ "mask-l-from": T() }], "mask-image-l-to-color": [{ "mask-l-to": T() }], "mask-image-x-from-pos": [{ "mask-x-from": be() }], "mask-image-x-to-pos": [{ "mask-x-to": be() }], "mask-image-x-from-color": [{ "mask-x-from": T() }], "mask-image-x-to-color": [{ "mask-x-to": T() }], "mask-image-y-from-pos": [{ "mask-y-from": be() }], "mask-image-y-to-pos": [{ "mask-y-to": be() }], "mask-image-y-from-color": [{ "mask-y-from": T() }], "mask-image-y-to-color": [{ "mask-y-to": T() }], "mask-image-radial": [{ "mask-radial": [M, w] }], "mask-image-radial-from-pos": [{ "mask-radial-from": be() }], "mask-image-radial-to-pos": [{ "mask-radial-to": be() }], "mask-image-radial-from-color": [{ "mask-radial-from": T() }], "mask-image-radial-to-color": [{ "mask-radial-to": T() }], "mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }], "mask-image-radial-size": [{ "mask-radial": [{ closest: ["side", "corner"], farthest: ["side", "corner"] }] }], "mask-image-radial-pos": [{ "mask-radial-at": v() }], "mask-image-conic-pos": [{ "mask-conic": [U, M, w] }], "mask-image-conic-from-pos": [{ "mask-conic-from": be() }], "mask-image-conic-to-pos": [{ "mask-conic-to": be() }], "mask-image-conic-from-color": [{ "mask-conic-from": T() }], "mask-image-conic-to-color": [{ "mask-conic-to": T() }], "mask-mode": [{ mask: ["alpha", "luminance", "match"] }], "mask-origin": [{ "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"] }], "mask-position": [{ mask: ma() }], "mask-repeat": [{ mask: K() }], "mask-size": [{ mask: Ma() }], "mask-type": [{ "mask-type": ["alpha", "luminance"] }], "mask-image": [{ mask: ["none", M, w] }], filter: [{ filter: ["", "none", M, w] }], blur: [{ blur: Ti() }], brightness: [{ brightness: [U, M, w] }], contrast: [{ contrast: [U, M, w] }], "drop-shadow": [{ "drop-shadow": ["", "none", p, Qr, Zr] }], "drop-shadow-color": [{ "drop-shadow": T() }], grayscale: [{ grayscale: ["", U, M, w] }], "hue-rotate": [{ "hue-rotate": [U, M, w] }], invert: [{ invert: ["", U, M, w] }], saturate: [{ saturate: [U, M, w] }], sepia: [{ sepia: ["", U, M, w] }], "backdrop-filter": [{ "backdrop-filter": ["", "none", M, w] }], "backdrop-blur": [{ "backdrop-blur": Ti() }], "backdrop-brightness": [{ "backdrop-brightness": [U, M, w] }], "backdrop-contrast": [{ "backdrop-contrast": [U, M, w] }], "backdrop-grayscale": [{ "backdrop-grayscale": ["", U, M, w] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [U, M, w] }], "backdrop-invert": [{ "backdrop-invert": ["", U, M, w] }], "backdrop-opacity": [{ "backdrop-opacity": [U, M, w] }], "backdrop-saturate": [{ "backdrop-saturate": [U, M, w] }], "backdrop-sepia": [{ "backdrop-sepia": ["", U, M, w] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": S() }], "border-spacing-x": [{ "border-spacing-x": S() }], "border-spacing-y": [{ "border-spacing-y": S() }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", M, w] }], "transition-behavior": [{ transition: ["normal", "discrete"] }], duration: [{ duration: [U, "initial", M, w] }], ease: [{ ease: ["linear", "initial", m, M, w] }], delay: [{ delay: [U, M, w] }], animate: [{ animate: ["none", i, M, w] }], backface: [{ backface: ["hidden", "visible"] }], perspective: [{ perspective: [y, M, w] }], "perspective-origin": [{ "perspective-origin": v() }], rotate: [{ rotate: Jo() }], "rotate-x": [{ "rotate-x": Jo() }], "rotate-y": [{ "rotate-y": Jo() }], "rotate-z": [{ "rotate-z": Jo() }], scale: [{ scale: Wo() }], "scale-x": [{ "scale-x": Wo() }], "scale-y": [{ "scale-y": Wo() }], "scale-z": [{ "scale-z": Wo() }], "scale-3d": ["scale-3d"], skew: [{ skew: Jr() }], "skew-x": [{ "skew-x": Jr() }], "skew-y": [{ "skew-y": Jr() }], transform: [{ transform: [M, w, "", "none", "gpu", "cpu"] }], "transform-origin": [{ origin: v() }], "transform-style": [{ transform: ["3d", "flat"] }], "transform-box": [{ transform: ["content", "border", "fill", "stroke", "view"] }], translate: [{ translate: $o() }], "translate-x": [{ "translate-x": $o() }], "translate-y": [{ "translate-y": $o() }], "translate-z": [{ "translate-z": $o() }], "translate-none": ["translate-none"], "translate-3d": ["translate-3d"], zoom: [{ zoom: [at, M, w] }], accent: [{ accent: T() }], appearance: [{ appearance: ["none", "auto"] }], "caret-color": [{ caret: T() }], "color-scheme": [{ scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", M, w] }], "field-sizing": [{ "field-sizing": ["fixed", "content"] }], "pointer-events": [{ "pointer-events": ["auto", "none"] }], resize: [{ resize: ["none", "", "y", "x"] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scrollbar-thumb-color": [{ "scrollbar-thumb": T() }], "scrollbar-track-color": [{ "scrollbar-track": T() }], "scrollbar-gutter": [{ "scrollbar-gutter": ["auto", "stable", "both"] }], "scrollbar-w": [{ scrollbar: ["auto", "thin", "none"] }], "scroll-m": [{ "scroll-m": S() }], "scroll-mx": [{ "scroll-mx": S() }], "scroll-my": [{ "scroll-my": S() }], "scroll-ms": [{ "scroll-ms": S() }], "scroll-me": [{ "scroll-me": S() }], "scroll-mbs": [{ "scroll-mbs": S() }], "scroll-mbe": [{ "scroll-mbe": S() }], "scroll-mt": [{ "scroll-mt": S() }], "scroll-mr": [{ "scroll-mr": S() }], "scroll-mb": [{ "scroll-mb": S() }], "scroll-ml": [{ "scroll-ml": S() }], "scroll-p": [{ "scroll-p": S() }], "scroll-px": [{ "scroll-px": S() }], "scroll-py": [{ "scroll-py": S() }], "scroll-ps": [{ "scroll-ps": S() }], "scroll-pe": [{ "scroll-pe": S() }], "scroll-pbs": [{ "scroll-pbs": S() }], "scroll-pbe": [{ "scroll-pbe": S() }], "scroll-pt": [{ "scroll-pt": S() }], "scroll-pr": [{ "scroll-pr": S() }], "scroll-pb": [{ "scroll-pb": S() }], "scroll-pl": [{ "scroll-pl": S() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", M, w] }], fill: [{ fill: ["none", ...T()] }], "stroke-w": [{ stroke: [U, Hu, Bl, Av] }], stroke: [{ stroke: ["none", ...T()] }], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { "container-named": ["container-type"], overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["start", "end", "right", "left"], "inset-y": ["inset-bs", "inset-be", "top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], "place-content": ["align-content", "justify-content"], "place-items": ["align-items", "justify-items"], "place-self": ["align-self", "justify-self"], p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"], px: ["ps", "pe", "pr", "pl"], py: ["pbs", "pbe", "pt", "pb"], m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"], mx: ["ms", "me", "mr", "ml"], my: ["mbs", "mbe", "mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"], sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"], "not-sr": ["sr"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"], "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"], "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"], "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"], "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"], "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"], "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"], "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"], "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"], "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"], "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"], "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"], translate: ["translate-x", "translate-y", "translate-none"], "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"], "translate-x": ["translate-none"], "translate-y": ["translate-none"], "translate-z": ["translate-none"], "translate-3d": ["translate-none"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"], contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"], "contain-size": ["contain"], "contain-layout": ["contain"], "contain-paint": ["contain"], "contain-style": ["contain"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] }, postfixLookupClassGroups: ["container-type"], orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"] };
  };
  var xg = dv(zv);
  var Qo = (...e) => xg(Yr(e)), Uv = Jx("ui-button", { variants: { variant: { default: "ui-button-default", outline: "ui-button-outline", ghost: "ui-button-ghost" }, size: { default: "ui-button-default-size", sm: "ui-button-sm" } }, defaultVariants: { variant: "default", size: "default" } }), Kr = ca.forwardRef(({ className: e, variant: a, size: t, asChild: l = false, ...u }, o) => ca.createElement(l ? bx : "button", { className: Qo(Uv({ variant: a, size: t, className: e })), ref: o, ...u })), gg = ca.forwardRef(({ className: e, type: a, ...t }, l) => ca.createElement("input", { type: a, className: Qo("ui-input", e), ref: l, ...t })), Cg = ca.forwardRef(({ className: e, ...a }, t) => ca.createElement("div", { ref: t, className: Qo("ui-card", e), ...a })), bi = ({ className: e, ...a }) => ca.createElement("span", { className: Qo("ui-badge", e), ...a }), Sg = ca.forwardRef(({ className: e, ...a }, t) => ca.createElement(Ox, { ref: t, className: Qo("ui-checkbox", e), ...a }, ca.createElement(qx, { className: "ui-checkbox-indicator" }, ca.createElement(Zo, { size: 14, strokeWidth: 3 }))));
