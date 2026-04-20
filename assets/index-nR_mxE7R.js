function mT(e, i) {
  for (var s = 0; s < i.length; s++) {
    const o = i[s];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const u in o)
        if (u !== "default" && !(u in e)) {
          const f = Object.getOwnPropertyDescriptor(o, u);
          f &&
            Object.defineProperty(
              e,
              u,
              f.get ? f : { enumerable: !0, get: () => o[u] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const u of document.querySelectorAll('link[rel="modulepreload"]')) o(u);
  new MutationObserver((u) => {
    for (const f of u)
      if (f.type === "childList")
        for (const d of f.addedNodes)
          d.tagName === "LINK" && d.rel === "modulepreload" && o(d);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(u) {
    const f = {};
    return (
      u.integrity && (f.integrity = u.integrity),
      u.referrerPolicy && (f.referrerPolicy = u.referrerPolicy),
      u.crossOrigin === "use-credentials"
        ? (f.credentials = "include")
        : u.crossOrigin === "anonymous"
        ? (f.credentials = "omit")
        : (f.credentials = "same-origin"),
      f
    );
  }
  function o(u) {
    if (u.ep) return;
    u.ep = !0;
    const f = s(u);
    fetch(u.href, f);
  }
})();
function f0(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Gc = { exports: {} },
  Qs = {};
var Qy;
function pT() {
  if (Qy) return Qs;
  Qy = 1;
  var e = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function s(o, u, f) {
    var d = null;
    if (
      (f !== void 0 && (d = "" + f),
      u.key !== void 0 && (d = "" + u.key),
      "key" in u)
    ) {
      f = {};
      for (var h in u) h !== "key" && (f[h] = u[h]);
    } else f = u;
    return (
      (u = f.ref),
      { $$typeof: e, type: o, key: d, ref: u !== void 0 ? u : null, props: f }
    );
  }
  return (Qs.Fragment = i), (Qs.jsx = s), (Qs.jsxs = s), Qs;
}
var Zy;
function yT() {
  return Zy || ((Zy = 1), (Gc.exports = pT())), Gc.exports;
}
var R = yT(),
  Yc = { exports: {} },
  Zs = {},
  Fc = { exports: {} },
  Xc = {};
var Iy;
function gT() {
  return (
    Iy ||
      ((Iy = 1),
      (function (e) {
        function i(_, Q) {
          var F = _.length;
          _.push(Q);
          t: for (; 0 < F; ) {
            var $ = (F - 1) >>> 1,
              S = _[$];
            if (0 < u(S, Q)) (_[$] = Q), (_[F] = S), (F = $);
            else break t;
          }
        }
        function s(_) {
          return _.length === 0 ? null : _[0];
        }
        function o(_) {
          if (_.length === 0) return null;
          var Q = _[0],
            F = _.pop();
          if (F !== Q) {
            _[0] = F;
            t: for (var $ = 0, S = _.length, G = S >>> 1; $ < G; ) {
              var W = 2 * ($ + 1) - 1,
                I = _[W],
                rt = W + 1,
                ft = _[rt];
              if (0 > u(I, F))
                rt < S && 0 > u(ft, I)
                  ? ((_[$] = ft), (_[rt] = F), ($ = rt))
                  : ((_[$] = I), (_[W] = F), ($ = W));
              else if (rt < S && 0 > u(ft, F))
                (_[$] = ft), (_[rt] = F), ($ = rt);
              else break t;
            }
          }
          return Q;
        }
        function u(_, Q) {
          var F = _.sortIndex - Q.sortIndex;
          return F !== 0 ? F : _.id - Q.id;
        }
        if (
          ((e.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var f = performance;
          e.unstable_now = function () {
            return f.now();
          };
        } else {
          var d = Date,
            h = d.now();
          e.unstable_now = function () {
            return d.now() - h;
          };
        }
        var m = [],
          p = [],
          y = 1,
          v = null,
          b = 3,
          w = !1,
          T = !1,
          C = !1,
          M = !1,
          N = typeof setTimeout == "function" ? setTimeout : null,
          z = typeof clearTimeout == "function" ? clearTimeout : null,
          j = typeof setImmediate < "u" ? setImmediate : null;
        function B(_) {
          for (var Q = s(p); Q !== null; ) {
            if (Q.callback === null) o(p);
            else if (Q.startTime <= _)
              o(p), (Q.sortIndex = Q.expirationTime), i(m, Q);
            else break;
            Q = s(p);
          }
        }
        function U(_) {
          if (((C = !1), B(_), !T))
            if (s(m) !== null) (T = !0), K || ((K = !0), ht());
            else {
              var Q = s(p);
              Q !== null && ct(U, Q.startTime - _);
            }
        }
        var K = !1,
          Z = -1,
          H = 5,
          tt = -1;
        function ut() {
          return M ? !0 : !(e.unstable_now() - tt < H);
        }
        function yt() {
          if (((M = !1), K)) {
            var _ = e.unstable_now();
            tt = _;
            var Q = !0;
            try {
              t: {
                (T = !1), C && ((C = !1), z(Z), (Z = -1)), (w = !0);
                var F = b;
                try {
                  e: {
                    for (
                      B(_), v = s(m);
                      v !== null && !(v.expirationTime > _ && ut());

                    ) {
                      var $ = v.callback;
                      if (typeof $ == "function") {
                        (v.callback = null), (b = v.priorityLevel);
                        var S = $(v.expirationTime <= _);
                        if (((_ = e.unstable_now()), typeof S == "function")) {
                          (v.callback = S), B(_), (Q = !0);
                          break e;
                        }
                        v === s(m) && o(m), B(_);
                      } else o(m);
                      v = s(m);
                    }
                    if (v !== null) Q = !0;
                    else {
                      var G = s(p);
                      G !== null && ct(U, G.startTime - _), (Q = !1);
                    }
                  }
                  break t;
                } finally {
                  (v = null), (b = F), (w = !1);
                }
                Q = void 0;
              }
            } finally {
              Q ? ht() : (K = !1);
            }
          }
        }
        var ht;
        if (typeof j == "function")
          ht = function () {
            j(yt);
          };
        else if (typeof MessageChannel < "u") {
          var wt = new MessageChannel(),
            J = wt.port2;
          (wt.port1.onmessage = yt),
            (ht = function () {
              J.postMessage(null);
            });
        } else
          ht = function () {
            N(yt, 0);
          };
        function ct(_, Q) {
          Z = N(function () {
            _(e.unstable_now());
          }, Q);
        }
        (e.unstable_IdlePriority = 5),
          (e.unstable_ImmediatePriority = 1),
          (e.unstable_LowPriority = 4),
          (e.unstable_NormalPriority = 3),
          (e.unstable_Profiling = null),
          (e.unstable_UserBlockingPriority = 2),
          (e.unstable_cancelCallback = function (_) {
            _.callback = null;
          }),
          (e.unstable_forceFrameRate = function (_) {
            0 > _ || 125 < _
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (H = 0 < _ ? Math.floor(1e3 / _) : 5);
          }),
          (e.unstable_getCurrentPriorityLevel = function () {
            return b;
          }),
          (e.unstable_next = function (_) {
            switch (b) {
              case 1:
              case 2:
              case 3:
                var Q = 3;
                break;
              default:
                Q = b;
            }
            var F = b;
            b = Q;
            try {
              return _();
            } finally {
              b = F;
            }
          }),
          (e.unstable_requestPaint = function () {
            M = !0;
          }),
          (e.unstable_runWithPriority = function (_, Q) {
            switch (_) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                _ = 3;
            }
            var F = b;
            b = _;
            try {
              return Q();
            } finally {
              b = F;
            }
          }),
          (e.unstable_scheduleCallback = function (_, Q, F) {
            var $ = e.unstable_now();
            switch (
              (typeof F == "object" && F !== null
                ? ((F = F.delay),
                  (F = typeof F == "number" && 0 < F ? $ + F : $))
                : (F = $),
              _)
            ) {
              case 1:
                var S = -1;
                break;
              case 2:
                S = 250;
                break;
              case 5:
                S = 1073741823;
                break;
              case 4:
                S = 1e4;
                break;
              default:
                S = 5e3;
            }
            return (
              (S = F + S),
              (_ = {
                id: y++,
                callback: Q,
                priorityLevel: _,
                startTime: F,
                expirationTime: S,
                sortIndex: -1,
              }),
              F > $
                ? ((_.sortIndex = F),
                  i(p, _),
                  s(m) === null &&
                    _ === s(p) &&
                    (C ? (z(Z), (Z = -1)) : (C = !0), ct(U, F - $)))
                : ((_.sortIndex = S),
                  i(m, _),
                  T || w || ((T = !0), K || ((K = !0), ht()))),
              _
            );
          }),
          (e.unstable_shouldYield = ut),
          (e.unstable_wrapCallback = function (_) {
            var Q = b;
            return function () {
              var F = b;
              b = Q;
              try {
                return _.apply(this, arguments);
              } finally {
                b = F;
              }
            };
          });
      })(Xc)),
    Xc
  );
}
var Wy;
function vT() {
  return Wy || ((Wy = 1), (Fc.exports = gT())), Fc.exports;
}
var Kc = { exports: {} },
  pt = {};
var Jy;
function bT() {
  if (Jy) return pt;
  Jy = 1;
  var e = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    s = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    u = Symbol.for("react.profiler"),
    f = Symbol.for("react.consumer"),
    d = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    m = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    y = Symbol.for("react.lazy"),
    v = Symbol.iterator;
  function b(S) {
    return S === null || typeof S != "object"
      ? null
      : ((S = (v && S[v]) || S["@@iterator"]),
        typeof S == "function" ? S : null);
  }
  var w = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    T = Object.assign,
    C = {};
  function M(S, G, W) {
    (this.props = S),
      (this.context = G),
      (this.refs = C),
      (this.updater = W || w);
  }
  (M.prototype.isReactComponent = {}),
    (M.prototype.setState = function (S, G) {
      if (typeof S != "object" && typeof S != "function" && S != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, S, G, "setState");
    }),
    (M.prototype.forceUpdate = function (S) {
      this.updater.enqueueForceUpdate(this, S, "forceUpdate");
    });
  function N() {}
  N.prototype = M.prototype;
  function z(S, G, W) {
    (this.props = S),
      (this.context = G),
      (this.refs = C),
      (this.updater = W || w);
  }
  var j = (z.prototype = new N());
  (j.constructor = z), T(j, M.prototype), (j.isPureReactComponent = !0);
  var B = Array.isArray,
    U = { H: null, A: null, T: null, S: null, V: null },
    K = Object.prototype.hasOwnProperty;
  function Z(S, G, W, I, rt, ft) {
    return (
      (W = ft.ref),
      { $$typeof: e, type: S, key: G, ref: W !== void 0 ? W : null, props: ft }
    );
  }
  function H(S, G) {
    return Z(S.type, G, void 0, void 0, void 0, S.props);
  }
  function tt(S) {
    return typeof S == "object" && S !== null && S.$$typeof === e;
  }
  function ut(S) {
    var G = { "=": "=0", ":": "=2" };
    return (
      "$" +
      S.replace(/[=:]/g, function (W) {
        return G[W];
      })
    );
  }
  var yt = /\/+/g;
  function ht(S, G) {
    return typeof S == "object" && S !== null && S.key != null
      ? ut("" + S.key)
      : G.toString(36);
  }
  function wt() {}
  function J(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (
          (typeof S.status == "string"
            ? S.then(wt, wt)
            : ((S.status = "pending"),
              S.then(
                function (G) {
                  S.status === "pending" &&
                    ((S.status = "fulfilled"), (S.value = G));
                },
                function (G) {
                  S.status === "pending" &&
                    ((S.status = "rejected"), (S.reason = G));
                }
              )),
          S.status)
        ) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function ct(S, G, W, I, rt) {
    var ft = typeof S;
    (ft === "undefined" || ft === "boolean") && (S = null);
    var st = !1;
    if (S === null) st = !0;
    else
      switch (ft) {
        case "bigint":
        case "string":
        case "number":
          st = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case e:
            case i:
              st = !0;
              break;
            case y:
              return (st = S._init), ct(st(S._payload), G, W, I, rt);
          }
      }
    if (st)
      return (
        (rt = rt(S)),
        (st = I === "" ? "." + ht(S, 0) : I),
        B(rt)
          ? ((W = ""),
            st != null && (W = st.replace(yt, "$&/") + "/"),
            ct(rt, G, W, "", function (Ct) {
              return Ct;
            }))
          : rt != null &&
            (tt(rt) &&
              (rt = H(
                rt,
                W +
                  (rt.key == null || (S && S.key === rt.key)
                    ? ""
                    : ("" + rt.key).replace(yt, "$&/") + "/") +
                  st
              )),
            G.push(rt)),
        1
      );
    st = 0;
    var Lt = I === "" ? "." : I + ":";
    if (B(S))
      for (var Rt = 0; Rt < S.length; Rt++)
        (I = S[Rt]), (ft = Lt + ht(I, Rt)), (st += ct(I, G, W, ft, rt));
    else if (((Rt = b(S)), typeof Rt == "function"))
      for (S = Rt.call(S), Rt = 0; !(I = S.next()).done; )
        (I = I.value), (ft = Lt + ht(I, Rt++)), (st += ct(I, G, W, ft, rt));
    else if (ft === "object") {
      if (typeof S.then == "function") return ct(J(S), G, W, I, rt);
      throw (
        ((G = String(S)),
        Error(
          "Objects are not valid as a React child (found: " +
            (G === "[object Object]"
              ? "object with keys {" + Object.keys(S).join(", ") + "}"
              : G) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return st;
  }
  function _(S, G, W) {
    if (S == null) return S;
    var I = [],
      rt = 0;
    return (
      ct(S, I, "", "", function (ft) {
        return G.call(W, ft, rt++);
      }),
      I
    );
  }
  function Q(S) {
    if (S._status === -1) {
      var G = S._result;
      (G = G()),
        G.then(
          function (W) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 1), (S._result = W));
          },
          function (W) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 2), (S._result = W));
          }
        ),
        S._status === -1 && ((S._status = 0), (S._result = G));
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var F =
    typeof reportError == "function"
      ? reportError
      : function (S) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var G = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof S == "object" &&
                S !== null &&
                typeof S.message == "string"
                  ? String(S.message)
                  : String(S),
              error: S,
            });
            if (!window.dispatchEvent(G)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", S);
            return;
          }
          console.error(S);
        };
  function $() {}
  return (
    (pt.Children = {
      map: _,
      forEach: function (S, G, W) {
        _(
          S,
          function () {
            G.apply(this, arguments);
          },
          W
        );
      },
      count: function (S) {
        var G = 0;
        return (
          _(S, function () {
            G++;
          }),
          G
        );
      },
      toArray: function (S) {
        return (
          _(S, function (G) {
            return G;
          }) || []
        );
      },
      only: function (S) {
        if (!tt(S))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return S;
      },
    }),
    (pt.Component = M),
    (pt.Fragment = s),
    (pt.Profiler = u),
    (pt.PureComponent = z),
    (pt.StrictMode = o),
    (pt.Suspense = m),
    (pt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = U),
    (pt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (S) {
        return U.H.useMemoCache(S);
      },
    }),
    (pt.cache = function (S) {
      return function () {
        return S.apply(null, arguments);
      };
    }),
    (pt.cloneElement = function (S, G, W) {
      if (S == null)
        throw Error(
          "The argument must be a React element, but you passed " + S + "."
        );
      var I = T({}, S.props),
        rt = S.key,
        ft = void 0;
      if (G != null)
        for (st in (G.ref !== void 0 && (ft = void 0),
        G.key !== void 0 && (rt = "" + G.key),
        G))
          !K.call(G, st) ||
            st === "key" ||
            st === "__self" ||
            st === "__source" ||
            (st === "ref" && G.ref === void 0) ||
            (I[st] = G[st]);
      var st = arguments.length - 2;
      if (st === 1) I.children = W;
      else if (1 < st) {
        for (var Lt = Array(st), Rt = 0; Rt < st; Rt++)
          Lt[Rt] = arguments[Rt + 2];
        I.children = Lt;
      }
      return Z(S.type, rt, void 0, void 0, ft, I);
    }),
    (pt.createContext = function (S) {
      return (
        (S = {
          $$typeof: d,
          _currentValue: S,
          _currentValue2: S,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (S.Provider = S),
        (S.Consumer = { $$typeof: f, _context: S }),
        S
      );
    }),
    (pt.createElement = function (S, G, W) {
      var I,
        rt = {},
        ft = null;
      if (G != null)
        for (I in (G.key !== void 0 && (ft = "" + G.key), G))
          K.call(G, I) &&
            I !== "key" &&
            I !== "__self" &&
            I !== "__source" &&
            (rt[I] = G[I]);
      var st = arguments.length - 2;
      if (st === 1) rt.children = W;
      else if (1 < st) {
        for (var Lt = Array(st), Rt = 0; Rt < st; Rt++)
          Lt[Rt] = arguments[Rt + 2];
        rt.children = Lt;
      }
      if (S && S.defaultProps)
        for (I in ((st = S.defaultProps), st))
          rt[I] === void 0 && (rt[I] = st[I]);
      return Z(S, ft, void 0, void 0, null, rt);
    }),
    (pt.createRef = function () {
      return { current: null };
    }),
    (pt.forwardRef = function (S) {
      return { $$typeof: h, render: S };
    }),
    (pt.isValidElement = tt),
    (pt.lazy = function (S) {
      return { $$typeof: y, _payload: { _status: -1, _result: S }, _init: Q };
    }),
    (pt.memo = function (S, G) {
      return { $$typeof: p, type: S, compare: G === void 0 ? null : G };
    }),
    (pt.startTransition = function (S) {
      var G = U.T,
        W = {};
      U.T = W;
      try {
        var I = S(),
          rt = U.S;
        rt !== null && rt(W, I),
          typeof I == "object" &&
            I !== null &&
            typeof I.then == "function" &&
            I.then($, F);
      } catch (ft) {
        F(ft);
      } finally {
        U.T = G;
      }
    }),
    (pt.unstable_useCacheRefresh = function () {
      return U.H.useCacheRefresh();
    }),
    (pt.use = function (S) {
      return U.H.use(S);
    }),
    (pt.useActionState = function (S, G, W) {
      return U.H.useActionState(S, G, W);
    }),
    (pt.useCallback = function (S, G) {
      return U.H.useCallback(S, G);
    }),
    (pt.useContext = function (S) {
      return U.H.useContext(S);
    }),
    (pt.useDebugValue = function () {}),
    (pt.useDeferredValue = function (S, G) {
      return U.H.useDeferredValue(S, G);
    }),
    (pt.useEffect = function (S, G, W) {
      var I = U.H;
      if (typeof W == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React."
        );
      return I.useEffect(S, G);
    }),
    (pt.useId = function () {
      return U.H.useId();
    }),
    (pt.useImperativeHandle = function (S, G, W) {
      return U.H.useImperativeHandle(S, G, W);
    }),
    (pt.useInsertionEffect = function (S, G) {
      return U.H.useInsertionEffect(S, G);
    }),
    (pt.useLayoutEffect = function (S, G) {
      return U.H.useLayoutEffect(S, G);
    }),
    (pt.useMemo = function (S, G) {
      return U.H.useMemo(S, G);
    }),
    (pt.useOptimistic = function (S, G) {
      return U.H.useOptimistic(S, G);
    }),
    (pt.useReducer = function (S, G, W) {
      return U.H.useReducer(S, G, W);
    }),
    (pt.useRef = function (S) {
      return U.H.useRef(S);
    }),
    (pt.useState = function (S) {
      return U.H.useState(S);
    }),
    (pt.useSyncExternalStore = function (S, G, W) {
      return U.H.useSyncExternalStore(S, G, W);
    }),
    (pt.useTransition = function () {
      return U.H.useTransition();
    }),
    (pt.version = "19.1.0"),
    pt
  );
}
var $y;
function pl() {
  return $y || (($y = 1), (Kc.exports = bT())), Kc.exports;
}
var Qc = { exports: {} },
  ue = {};
var tg;
function xT() {
  if (tg) return ue;
  tg = 1;
  var e = pl();
  function i(m) {
    var p = "https://react.dev/errors/" + m;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var y = 2; y < arguments.length; y++)
        p += "&args[]=" + encodeURIComponent(arguments[y]);
    }
    return (
      "Minified React error #" +
      m +
      "; visit " +
      p +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s() {}
  var o = {
      d: {
        f: s,
        r: function () {
          throw Error(i(522));
        },
        D: s,
        C: s,
        L: s,
        m: s,
        X: s,
        S: s,
        M: s,
      },
      p: 0,
      findDOMNode: null,
    },
    u = Symbol.for("react.portal");
  function f(m, p, y) {
    var v =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: v == null ? null : "" + v,
      children: m,
      containerInfo: p,
      implementation: y,
    };
  }
  var d = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(m, p) {
    if (m === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return (
    (ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (ue.createPortal = function (m, p) {
      var y =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!p || (p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11))
        throw Error(i(299));
      return f(m, p, null, y);
    }),
    (ue.flushSync = function (m) {
      var p = d.T,
        y = o.p;
      try {
        if (((d.T = null), (o.p = 2), m)) return m();
      } finally {
        (d.T = p), (o.p = y), o.d.f();
      }
    }),
    (ue.preconnect = function (m, p) {
      typeof m == "string" &&
        (p
          ? ((p = p.crossOrigin),
            (p =
              typeof p == "string"
                ? p === "use-credentials"
                  ? p
                  : ""
                : void 0))
          : (p = null),
        o.d.C(m, p));
    }),
    (ue.prefetchDNS = function (m) {
      typeof m == "string" && o.d.D(m);
    }),
    (ue.preinit = function (m, p) {
      if (typeof m == "string" && p && typeof p.as == "string") {
        var y = p.as,
          v = h(y, p.crossOrigin),
          b = typeof p.integrity == "string" ? p.integrity : void 0,
          w = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
        y === "style"
          ? o.d.S(m, typeof p.precedence == "string" ? p.precedence : void 0, {
              crossOrigin: v,
              integrity: b,
              fetchPriority: w,
            })
          : y === "script" &&
            o.d.X(m, {
              crossOrigin: v,
              integrity: b,
              fetchPriority: w,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
      }
    }),
    (ue.preinitModule = function (m, p) {
      if (typeof m == "string")
        if (typeof p == "object" && p !== null) {
          if (p.as == null || p.as === "script") {
            var y = h(p.as, p.crossOrigin);
            o.d.M(m, {
              crossOrigin: y,
              integrity: typeof p.integrity == "string" ? p.integrity : void 0,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
          }
        } else p == null && o.d.M(m);
    }),
    (ue.preload = function (m, p) {
      if (
        typeof m == "string" &&
        typeof p == "object" &&
        p !== null &&
        typeof p.as == "string"
      ) {
        var y = p.as,
          v = h(y, p.crossOrigin);
        o.d.L(m, y, {
          crossOrigin: v,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          type: typeof p.type == "string" ? p.type : void 0,
          fetchPriority:
            typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
          referrerPolicy:
            typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
          imageSrcSet:
            typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
          imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
          media: typeof p.media == "string" ? p.media : void 0,
        });
      }
    }),
    (ue.preloadModule = function (m, p) {
      if (typeof m == "string")
        if (p) {
          var y = h(p.as, p.crossOrigin);
          o.d.m(m, {
            as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
            crossOrigin: y,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          });
        } else o.d.m(m);
    }),
    (ue.requestFormReset = function (m) {
      o.d.r(m);
    }),
    (ue.unstable_batchedUpdates = function (m, p) {
      return m(p);
    }),
    (ue.useFormState = function (m, p, y) {
      return d.H.useFormState(m, p, y);
    }),
    (ue.useFormStatus = function () {
      return d.H.useHostTransitionStatus();
    }),
    (ue.version = "19.1.0"),
    ue
  );
}
var eg;
function d0() {
  if (eg) return Qc.exports;
  eg = 1;
  function e() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (i) {
        console.error(i);
      }
  }
  return e(), (Qc.exports = xT()), Qc.exports;
}
var ng;
function ST() {
  if (ng) return Zs;
  ng = 1;
  var e = vT(),
    i = pl(),
    s = d0();
  function o(t) {
    var n = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        n += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      n +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function u(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function f(t) {
    var n = t,
      a = t;
    if (t.alternate) for (; n.return; ) n = n.return;
    else {
      t = n;
      do (n = t), (n.flags & 4098) !== 0 && (a = n.return), (t = n.return);
      while (t);
    }
    return n.tag === 3 ? a : null;
  }
  function d(t) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        (n === null && ((t = t.alternate), t !== null && (n = t.memoizedState)),
        n !== null)
      )
        return n.dehydrated;
    }
    return null;
  }
  function h(t) {
    if (f(t) !== t) throw Error(o(188));
  }
  function m(t) {
    var n = t.alternate;
    if (!n) {
      if (((n = f(t)), n === null)) throw Error(o(188));
      return n !== t ? null : t;
    }
    for (var a = t, r = n; ; ) {
      var l = a.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (((r = l.return), r !== null)) {
          a = r;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === a) return h(l), t;
          if (c === r) return h(l), n;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== r.return) (a = l), (r = c);
      else {
        for (var g = !1, x = l.child; x; ) {
          if (x === a) {
            (g = !0), (a = l), (r = c);
            break;
          }
          if (x === r) {
            (g = !0), (r = l), (a = c);
            break;
          }
          x = x.sibling;
        }
        if (!g) {
          for (x = c.child; x; ) {
            if (x === a) {
              (g = !0), (a = c), (r = l);
              break;
            }
            if (x === r) {
              (g = !0), (r = c), (a = l);
              break;
            }
            x = x.sibling;
          }
          if (!g) throw Error(o(189));
        }
      }
      if (a.alternate !== r) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? t : n;
  }
  function p(t) {
    var n = t.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((n = p(t)), n !== null)) return n;
      t = t.sibling;
    }
    return null;
  }
  var y = Object.assign,
    v = Symbol.for("react.element"),
    b = Symbol.for("react.transitional.element"),
    w = Symbol.for("react.portal"),
    T = Symbol.for("react.fragment"),
    C = Symbol.for("react.strict_mode"),
    M = Symbol.for("react.profiler"),
    N = Symbol.for("react.provider"),
    z = Symbol.for("react.consumer"),
    j = Symbol.for("react.context"),
    B = Symbol.for("react.forward_ref"),
    U = Symbol.for("react.suspense"),
    K = Symbol.for("react.suspense_list"),
    Z = Symbol.for("react.memo"),
    H = Symbol.for("react.lazy"),
    tt = Symbol.for("react.activity"),
    ut = Symbol.for("react.memo_cache_sentinel"),
    yt = Symbol.iterator;
  function ht(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (yt && t[yt]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var wt = Symbol.for("react.client.reference");
  function J(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === wt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case T:
        return "Fragment";
      case M:
        return "Profiler";
      case C:
        return "StrictMode";
      case U:
        return "Suspense";
      case K:
        return "SuspenseList";
      case tt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case w:
          return "Portal";
        case j:
          return (t.displayName || "Context") + ".Provider";
        case z:
          return (t._context.displayName || "Context") + ".Consumer";
        case B:
          var n = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = n.displayName || n.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case Z:
          return (
            (n = t.displayName || null), n !== null ? n : J(t.type) || "Memo"
          );
        case H:
          (n = t._payload), (t = t._init);
          try {
            return J(t(n));
          } catch {}
      }
    return null;
  }
  var ct = Array.isArray,
    _ = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Q = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    F = { pending: !1, data: null, method: null, action: null },
    $ = [],
    S = -1;
  function G(t) {
    return { current: t };
  }
  function W(t) {
    0 > S || ((t.current = $[S]), ($[S] = null), S--);
  }
  function I(t, n) {
    S++, ($[S] = t.current), (t.current = n);
  }
  var rt = G(null),
    ft = G(null),
    st = G(null),
    Lt = G(null);
  function Rt(t, n) {
    switch ((I(st, n), I(ft, t), I(rt, null), n.nodeType)) {
      case 9:
      case 11:
        t = (t = n.documentElement) && (t = t.namespaceURI) ? wy(t) : 0;
        break;
      default:
        if (((t = n.tagName), (n = n.namespaceURI)))
          (n = wy(n)), (t = Ty(n, t));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    W(rt), I(rt, t);
  }
  function Ct() {
    W(rt), W(ft), W(st);
  }
  function Un(t) {
    t.memoizedState !== null && I(Lt, t);
    var n = rt.current,
      a = Ty(n, t.type);
    n !== a && (I(ft, t), I(rt, a));
  }
  function Ke(t) {
    ft.current === t && (W(rt), W(ft)),
      Lt.current === t && (W(Lt), (Gs._currentValue = F));
  }
  var rn = Object.prototype.hasOwnProperty,
    ze = e.unstable_scheduleCallback,
    Bn = e.unstable_cancelCallback,
    X1 = e.unstable_shouldYield,
    K1 = e.unstable_requestPaint,
    on = e.unstable_now,
    Q1 = e.unstable_getCurrentPriorityLevel,
    nh = e.unstable_ImmediatePriority,
    ih = e.unstable_UserBlockingPriority,
    br = e.unstable_NormalPriority,
    Z1 = e.unstable_LowPriority,
    ah = e.unstable_IdlePriority,
    I1 = e.log,
    W1 = e.unstable_setDisableYieldValue,
    Wa = null,
    Ee = null;
  function Hn(t) {
    if (
      (typeof I1 == "function" && W1(t),
      Ee && typeof Ee.setStrictMode == "function")
    )
      try {
        Ee.setStrictMode(Wa, t);
      } catch {}
  }
  var Ae = Math.clz32 ? Math.clz32 : tS,
    J1 = Math.log,
    $1 = Math.LN2;
  function tS(t) {
    return (t >>>= 0), t === 0 ? 32 : (31 - ((J1(t) / $1) | 0)) | 0;
  }
  var xr = 256,
    Sr = 4194304;
  function wi(t) {
    var n = t & 42;
    if (n !== 0) return n;
    switch (t & -t) {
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
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function wr(t, n, a) {
    var r = t.pendingLanes;
    if (r === 0) return 0;
    var l = 0,
      c = t.suspendedLanes,
      g = t.pingedLanes;
    t = t.warmLanes;
    var x = r & 134217727;
    return (
      x !== 0
        ? ((r = x & ~c),
          r !== 0
            ? (l = wi(r))
            : ((g &= x),
              g !== 0
                ? (l = wi(g))
                : a || ((a = x & ~t), a !== 0 && (l = wi(a)))))
        : ((x = r & ~c),
          x !== 0
            ? (l = wi(x))
            : g !== 0
            ? (l = wi(g))
            : a || ((a = r & ~t), a !== 0 && (l = wi(a)))),
      l === 0
        ? 0
        : n !== 0 &&
          n !== l &&
          (n & c) === 0 &&
          ((c = l & -l),
          (a = n & -n),
          c >= a || (c === 32 && (a & 4194048) !== 0))
        ? n
        : l
    );
  }
  function Ja(t, n) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & n) === 0;
  }
  function eS(t, n) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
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
        return n + 5e3;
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
  function sh() {
    var t = xr;
    return (xr <<= 1), (xr & 4194048) === 0 && (xr = 256), t;
  }
  function rh() {
    var t = Sr;
    return (Sr <<= 1), (Sr & 62914560) === 0 && (Sr = 4194304), t;
  }
  function jl(t) {
    for (var n = [], a = 0; 31 > a; a++) n.push(t);
    return n;
  }
  function $a(t, n) {
    (t.pendingLanes |= n),
      n !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0));
  }
  function nS(t, n, a, r, l, c) {
    var g = t.pendingLanes;
    (t.pendingLanes = a),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= a),
      (t.entangledLanes &= a),
      (t.errorRecoveryDisabledLanes &= a),
      (t.shellSuspendCounter = 0);
    var x = t.entanglements,
      A = t.expirationTimes,
      L = t.hiddenUpdates;
    for (a = g & ~a; 0 < a; ) {
      var q = 31 - Ae(a),
        X = 1 << q;
      (x[q] = 0), (A[q] = -1);
      var P = L[q];
      if (P !== null)
        for (L[q] = null, q = 0; q < P.length; q++) {
          var k = P[q];
          k !== null && (k.lane &= -536870913);
        }
      a &= ~X;
    }
    r !== 0 && oh(t, r, 0),
      c !== 0 && l === 0 && t.tag !== 0 && (t.suspendedLanes |= c & ~(g & ~n));
  }
  function oh(t, n, a) {
    (t.pendingLanes |= n), (t.suspendedLanes &= ~n);
    var r = 31 - Ae(n);
    (t.entangledLanes |= n),
      (t.entanglements[r] = t.entanglements[r] | 1073741824 | (a & 4194090));
  }
  function lh(t, n) {
    var a = (t.entangledLanes |= n);
    for (t = t.entanglements; a; ) {
      var r = 31 - Ae(a),
        l = 1 << r;
      (l & n) | (t[r] & n) && (t[r] |= n), (a &= ~l);
    }
  }
  function _l(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Vl(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function uh() {
    var t = Q.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : qy(t.type));
  }
  function iS(t, n) {
    var a = Q.p;
    try {
      return (Q.p = t), n();
    } finally {
      Q.p = a;
    }
  }
  var qn = Math.random().toString(36).slice(2),
    oe = "__reactFiber$" + qn,
    ye = "__reactProps$" + qn,
    Zi = "__reactContainer$" + qn,
    zl = "__reactEvents$" + qn,
    aS = "__reactListeners$" + qn,
    sS = "__reactHandles$" + qn,
    ch = "__reactResources$" + qn,
    ts = "__reactMarker$" + qn;
  function Ll(t) {
    delete t[oe], delete t[ye], delete t[zl], delete t[aS], delete t[sS];
  }
  function Ii(t) {
    var n = t[oe];
    if (n) return n;
    for (var a = t.parentNode; a; ) {
      if ((n = a[Zi] || a[oe])) {
        if (
          ((a = n.alternate),
          n.child !== null || (a !== null && a.child !== null))
        )
          for (t = Cy(t); t !== null; ) {
            if ((a = t[oe])) return a;
            t = Cy(t);
          }
        return n;
      }
      (t = a), (a = t.parentNode);
    }
    return null;
  }
  function Wi(t) {
    if ((t = t[oe] || t[Zi])) {
      var n = t.tag;
      if (n === 5 || n === 6 || n === 13 || n === 26 || n === 27 || n === 3)
        return t;
    }
    return null;
  }
  function es(t) {
    var n = t.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Ji(t) {
    var n = t[ch];
    return (
      n ||
        (n = t[ch] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      n
    );
  }
  function $t(t) {
    t[ts] = !0;
  }
  var fh = new Set(),
    dh = {};
  function Ti(t, n) {
    $i(t, n), $i(t + "Capture", n);
  }
  function $i(t, n) {
    for (dh[t] = n, t = 0; t < n.length; t++) fh.add(n[t]);
  }
  var rS = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    hh = {},
    mh = {};
  function oS(t) {
    return rn.call(mh, t)
      ? !0
      : rn.call(hh, t)
      ? !1
      : rS.test(t)
      ? (mh[t] = !0)
      : ((hh[t] = !0), !1);
  }
  function Tr(t, n, a) {
    if (oS(n))
      if (a === null) t.removeAttribute(n);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(n);
            return;
          case "boolean":
            var r = n.toLowerCase().slice(0, 5);
            if (r !== "data-" && r !== "aria-") {
              t.removeAttribute(n);
              return;
            }
        }
        t.setAttribute(n, "" + a);
      }
  }
  function Er(t, n, a) {
    if (a === null) t.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttribute(n, "" + a);
    }
  }
  function bn(t, n, a, r) {
    if (r === null) t.removeAttribute(a);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(n, a, "" + r);
    }
  }
  var Pl, ph;
  function ta(t) {
    if (Pl === void 0)
      try {
        throw Error();
      } catch (a) {
        var n = a.stack.trim().match(/\n( *(at )?)/);
        (Pl = (n && n[1]) || ""),
          (ph =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      Pl +
      t +
      ph
    );
  }
  var kl = !1;
  function Ul(t, n) {
    if (!t || kl) return "";
    kl = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r = {
        DetermineComponentFrameRoot: function () {
          try {
            if (n) {
              var X = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(X.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(X, []);
                } catch (k) {
                  var P = k;
                }
                Reflect.construct(t, [], X);
              } else {
                try {
                  X.call();
                } catch (k) {
                  P = k;
                }
                t.call(X.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (k) {
                P = k;
              }
              (X = t()) &&
                typeof X.catch == "function" &&
                X.catch(function () {});
            }
          } catch (k) {
            if (k && P && typeof k.stack == "string") return [k.stack, P.stack];
          }
          return [null, null];
        },
      };
      r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        r.DetermineComponentFrameRoot,
        "name"
      );
      l &&
        l.configurable &&
        Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var c = r.DetermineComponentFrameRoot(),
        g = c[0],
        x = c[1];
      if (g && x) {
        var A = g.split(`
`),
          L = x.split(`
`);
        for (
          l = r = 0;
          r < A.length && !A[r].includes("DetermineComponentFrameRoot");

        )
          r++;
        for (; l < L.length && !L[l].includes("DetermineComponentFrameRoot"); )
          l++;
        if (r === A.length || l === L.length)
          for (
            r = A.length - 1, l = L.length - 1;
            1 <= r && 0 <= l && A[r] !== L[l];

          )
            l--;
        for (; 1 <= r && 0 <= l; r--, l--)
          if (A[r] !== L[l]) {
            if (r !== 1 || l !== 1)
              do
                if ((r--, l--, 0 > l || A[r] !== L[l])) {
                  var q =
                    `
` + A[r].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      q.includes("<anonymous>") &&
                      (q = q.replace("<anonymous>", t.displayName)),
                    q
                  );
                }
              while (1 <= r && 0 <= l);
            break;
          }
      }
    } finally {
      (kl = !1), (Error.prepareStackTrace = a);
    }
    return (a = t ? t.displayName || t.name : "") ? ta(a) : "";
  }
  function lS(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ta(t.type);
      case 16:
        return ta("Lazy");
      case 13:
        return ta("Suspense");
      case 19:
        return ta("SuspenseList");
      case 0:
      case 15:
        return Ul(t.type, !1);
      case 11:
        return Ul(t.type.render, !1);
      case 1:
        return Ul(t.type, !0);
      case 31:
        return ta("Activity");
      default:
        return "";
    }
  }
  function yh(t) {
    try {
      var n = "";
      do (n += lS(t)), (t = t.return);
      while (t);
      return n;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  function Le(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function gh(t) {
    var n = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (n === "checkbox" || n === "radio")
    );
  }
  function uS(t) {
    var n = gh(t) ? "checked" : "value",
      a = Object.getOwnPropertyDescriptor(t.constructor.prototype, n),
      r = "" + t[n];
    if (
      !t.hasOwnProperty(n) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var l = a.get,
        c = a.set;
      return (
        Object.defineProperty(t, n, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (g) {
            (r = "" + g), c.call(this, g);
          },
        }),
        Object.defineProperty(t, n, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (g) {
            r = "" + g;
          },
          stopTracking: function () {
            (t._valueTracker = null), delete t[n];
          },
        }
      );
    }
  }
  function Ar(t) {
    t._valueTracker || (t._valueTracker = uS(t));
  }
  function vh(t) {
    if (!t) return !1;
    var n = t._valueTracker;
    if (!n) return !0;
    var a = n.getValue(),
      r = "";
    return (
      t && (r = gh(t) ? (t.checked ? "true" : "false") : t.value),
      (t = r),
      t !== a ? (n.setValue(t), !0) : !1
    );
  }
  function Rr(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var cS = /[\n"\\]/g;
  function Pe(t) {
    return t.replace(cS, function (n) {
      return "\\" + n.charCodeAt(0).toString(16) + " ";
    });
  }
  function Bl(t, n, a, r, l, c, g, x) {
    (t.name = ""),
      g != null &&
      typeof g != "function" &&
      typeof g != "symbol" &&
      typeof g != "boolean"
        ? (t.type = g)
        : t.removeAttribute("type"),
      n != null
        ? g === "number"
          ? ((n === 0 && t.value === "") || t.value != n) &&
            (t.value = "" + Le(n))
          : t.value !== "" + Le(n) && (t.value = "" + Le(n))
        : (g !== "submit" && g !== "reset") || t.removeAttribute("value"),
      n != null
        ? Hl(t, g, Le(n))
        : a != null
        ? Hl(t, g, Le(a))
        : r != null && t.removeAttribute("value"),
      l == null && c != null && (t.defaultChecked = !!c),
      l != null &&
        (t.checked = l && typeof l != "function" && typeof l != "symbol"),
      x != null &&
      typeof x != "function" &&
      typeof x != "symbol" &&
      typeof x != "boolean"
        ? (t.name = "" + Le(x))
        : t.removeAttribute("name");
  }
  function bh(t, n, a, r, l, c, g, x) {
    if (
      (c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (t.type = c),
      n != null || a != null)
    ) {
      if (!((c !== "submit" && c !== "reset") || n != null)) return;
      (a = a != null ? "" + Le(a) : ""),
        (n = n != null ? "" + Le(n) : a),
        x || n === t.value || (t.value = n),
        (t.defaultValue = n);
    }
    (r = r ?? l),
      (r = typeof r != "function" && typeof r != "symbol" && !!r),
      (t.checked = x ? t.checked : !!r),
      (t.defaultChecked = !!r),
      g != null &&
        typeof g != "function" &&
        typeof g != "symbol" &&
        typeof g != "boolean" &&
        (t.name = g);
  }
  function Hl(t, n, a) {
    (n === "number" && Rr(t.ownerDocument) === t) ||
      t.defaultValue === "" + a ||
      (t.defaultValue = "" + a);
  }
  function ea(t, n, a, r) {
    if (((t = t.options), n)) {
      n = {};
      for (var l = 0; l < a.length; l++) n["$" + a[l]] = !0;
      for (a = 0; a < t.length; a++)
        (l = n.hasOwnProperty("$" + t[a].value)),
          t[a].selected !== l && (t[a].selected = l),
          l && r && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + Le(a), n = null, l = 0; l < t.length; l++) {
        if (t[l].value === a) {
          (t[l].selected = !0), r && (t[l].defaultSelected = !0);
          return;
        }
        n !== null || t[l].disabled || (n = t[l]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function xh(t, n, a) {
    if (
      n != null &&
      ((n = "" + Le(n)), n !== t.value && (t.value = n), a == null)
    ) {
      t.defaultValue !== n && (t.defaultValue = n);
      return;
    }
    t.defaultValue = a != null ? "" + Le(a) : "";
  }
  function Sh(t, n, a, r) {
    if (n == null) {
      if (r != null) {
        if (a != null) throw Error(o(92));
        if (ct(r)) {
          if (1 < r.length) throw Error(o(93));
          r = r[0];
        }
        a = r;
      }
      a == null && (a = ""), (n = a);
    }
    (a = Le(n)),
      (t.defaultValue = a),
      (r = t.textContent),
      r === a && r !== "" && r !== null && (t.value = r);
  }
  function na(t, n) {
    if (n) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = n;
        return;
      }
    }
    t.textContent = n;
  }
  var fS = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function wh(t, n, a) {
    var r = n.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? r
        ? t.setProperty(n, "")
        : n === "float"
        ? (t.cssFloat = "")
        : (t[n] = "")
      : r
      ? t.setProperty(n, a)
      : typeof a != "number" || a === 0 || fS.has(n)
      ? n === "float"
        ? (t.cssFloat = a)
        : (t[n] = ("" + a).trim())
      : (t[n] = a + "px");
  }
  function Th(t, n, a) {
    if (n != null && typeof n != "object") throw Error(o(62));
    if (((t = t.style), a != null)) {
      for (var r in a)
        !a.hasOwnProperty(r) ||
          (n != null && n.hasOwnProperty(r)) ||
          (r.indexOf("--") === 0
            ? t.setProperty(r, "")
            : r === "float"
            ? (t.cssFloat = "")
            : (t[r] = ""));
      for (var l in n)
        (r = n[l]), n.hasOwnProperty(l) && a[l] !== r && wh(t, l, r);
    } else for (var c in n) n.hasOwnProperty(c) && wh(t, c, n[c]);
  }
  function ql(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var dS = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    hS =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Cr(t) {
    return hS.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  var Gl = null;
  function Yl(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var ia = null,
    aa = null;
  function Eh(t) {
    var n = Wi(t);
    if (n && (t = n.stateNode)) {
      var a = t[ye] || null;
      t: switch (((t = n.stateNode), n.type)) {
        case "input":
          if (
            (Bl(
              t,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name
            ),
            (n = a.name),
            a.type === "radio" && n != null)
          ) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + Pe("" + n) + '"][type="radio"]'
              ),
                n = 0;
              n < a.length;
              n++
            ) {
              var r = a[n];
              if (r !== t && r.form === t.form) {
                var l = r[ye] || null;
                if (!l) throw Error(o(90));
                Bl(
                  r,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name
                );
              }
            }
            for (n = 0; n < a.length; n++)
              (r = a[n]), r.form === t.form && vh(r);
          }
          break t;
        case "textarea":
          xh(t, a.value, a.defaultValue);
          break t;
        case "select":
          (n = a.value), n != null && ea(t, !!a.multiple, n, !1);
      }
    }
  }
  var Fl = !1;
  function Ah(t, n, a) {
    if (Fl) return t(n, a);
    Fl = !0;
    try {
      var r = t(n);
      return r;
    } finally {
      if (
        ((Fl = !1),
        (ia !== null || aa !== null) &&
          (ho(), ia && ((n = ia), (t = aa), (aa = ia = null), Eh(n), t)))
      )
        for (n = 0; n < t.length; n++) Eh(t[n]);
    }
  }
  function ns(t, n) {
    var a = t.stateNode;
    if (a === null) return null;
    var r = a[ye] || null;
    if (r === null) return null;
    a = r[n];
    t: switch (n) {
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
        (r = !r.disabled) ||
          ((t = t.type),
          (r = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !r);
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function") throw Error(o(231, n, typeof a));
    return a;
  }
  var xn = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Xl = !1;
  if (xn)
    try {
      var is = {};
      Object.defineProperty(is, "passive", {
        get: function () {
          Xl = !0;
        },
      }),
        window.addEventListener("test", is, is),
        window.removeEventListener("test", is, is);
    } catch {
      Xl = !1;
    }
  var Gn = null,
    Kl = null,
    Mr = null;
  function Rh() {
    if (Mr) return Mr;
    var t,
      n = Kl,
      a = n.length,
      r,
      l = "value" in Gn ? Gn.value : Gn.textContent,
      c = l.length;
    for (t = 0; t < a && n[t] === l[t]; t++);
    var g = a - t;
    for (r = 1; r <= g && n[a - r] === l[c - r]; r++);
    return (Mr = l.slice(t, 1 < r ? 1 - r : void 0));
  }
  function Or(t) {
    var n = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && n === 13 && (t = 13))
        : (t = n),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Dr() {
    return !0;
  }
  function Ch() {
    return !1;
  }
  function ge(t) {
    function n(a, r, l, c, g) {
      (this._reactName = a),
        (this._targetInst = l),
        (this.type = r),
        (this.nativeEvent = c),
        (this.target = g),
        (this.currentTarget = null);
      for (var x in t)
        t.hasOwnProperty(x) && ((a = t[x]), (this[x] = a ? a(c) : c[x]));
      return (
        (this.isDefaultPrevented = (
          c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1
        )
          ? Dr
          : Ch),
        (this.isPropagationStopped = Ch),
        this
      );
    }
    return (
      y(n.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = Dr));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = Dr));
        },
        persist: function () {},
        isPersistent: Dr,
      }),
      n
    );
  }
  var Ei = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Nr = ge(Ei),
    as = y({}, Ei, { view: 0, detail: 0 }),
    mS = ge(as),
    Ql,
    Zl,
    ss,
    jr = y({}, as, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Wl,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== ss &&
              (ss && t.type === "mousemove"
                ? ((Ql = t.screenX - ss.screenX), (Zl = t.screenY - ss.screenY))
                : (Zl = Ql = 0),
              (ss = t)),
            Ql);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Zl;
      },
    }),
    Mh = ge(jr),
    pS = y({}, jr, { dataTransfer: 0 }),
    yS = ge(pS),
    gS = y({}, as, { relatedTarget: 0 }),
    Il = ge(gS),
    vS = y({}, Ei, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    bS = ge(vS),
    xS = y({}, Ei, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    SS = ge(xS),
    wS = y({}, Ei, { data: 0 }),
    Oh = ge(wS),
    TS = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    ES = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    AS = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function RS(t) {
    var n = this.nativeEvent;
    return n.getModifierState
      ? n.getModifierState(t)
      : (t = AS[t])
      ? !!n[t]
      : !1;
  }
  function Wl() {
    return RS;
  }
  var CS = y({}, as, {
      key: function (t) {
        if (t.key) {
          var n = TS[t.key] || t.key;
          if (n !== "Unidentified") return n;
        }
        return t.type === "keypress"
          ? ((t = Or(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
          ? ES[t.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Wl,
      charCode: function (t) {
        return t.type === "keypress" ? Or(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Or(t)
          : t.type === "keydown" || t.type === "keyup"
          ? t.keyCode
          : 0;
      },
    }),
    MS = ge(CS),
    OS = y({}, jr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Dh = ge(OS),
    DS = y({}, as, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Wl,
    }),
    NS = ge(DS),
    jS = y({}, Ei, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    _S = ge(jS),
    VS = y({}, jr, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
          ? -t.wheelDeltaX
          : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
          ? -t.wheelDeltaY
          : "wheelDelta" in t
          ? -t.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    zS = ge(VS),
    LS = y({}, Ei, { newState: 0, oldState: 0 }),
    PS = ge(LS),
    kS = [9, 13, 27, 32],
    Jl = xn && "CompositionEvent" in window,
    rs = null;
  xn && "documentMode" in document && (rs = document.documentMode);
  var US = xn && "TextEvent" in window && !rs,
    Nh = xn && (!Jl || (rs && 8 < rs && 11 >= rs)),
    jh = " ",
    _h = !1;
  function Vh(t, n) {
    switch (t) {
      case "keyup":
        return kS.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function zh(t) {
    return (t = t.detail), typeof t == "object" && "data" in t ? t.data : null;
  }
  var sa = !1;
  function BS(t, n) {
    switch (t) {
      case "compositionend":
        return zh(n);
      case "keypress":
        return n.which !== 32 ? null : ((_h = !0), jh);
      case "textInput":
        return (t = n.data), t === jh && _h ? null : t;
      default:
        return null;
    }
  }
  function HS(t, n) {
    if (sa)
      return t === "compositionend" || (!Jl && Vh(t, n))
        ? ((t = Rh()), (Mr = Kl = Gn = null), (sa = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || (n.ctrlKey && n.altKey)) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return Nh && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var qS = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Lh(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return n === "input" ? !!qS[t.type] : n === "textarea";
  }
  function Ph(t, n, a, r) {
    ia ? (aa ? aa.push(r) : (aa = [r])) : (ia = r),
      (n = bo(n, "onChange")),
      0 < n.length &&
        ((a = new Nr("onChange", "change", null, a, r)),
        t.push({ event: a, listeners: n }));
  }
  var os = null,
    ls = null;
  function GS(t) {
    gy(t, 0);
  }
  function _r(t) {
    var n = es(t);
    if (vh(n)) return t;
  }
  function kh(t, n) {
    if (t === "change") return n;
  }
  var Uh = !1;
  if (xn) {
    var $l;
    if (xn) {
      var tu = "oninput" in document;
      if (!tu) {
        var Bh = document.createElement("div");
        Bh.setAttribute("oninput", "return;"),
          (tu = typeof Bh.oninput == "function");
      }
      $l = tu;
    } else $l = !1;
    Uh = $l && (!document.documentMode || 9 < document.documentMode);
  }
  function Hh() {
    os && (os.detachEvent("onpropertychange", qh), (ls = os = null));
  }
  function qh(t) {
    if (t.propertyName === "value" && _r(ls)) {
      var n = [];
      Ph(n, ls, t, Yl(t)), Ah(GS, n);
    }
  }
  function YS(t, n, a) {
    t === "focusin"
      ? (Hh(), (os = n), (ls = a), os.attachEvent("onpropertychange", qh))
      : t === "focusout" && Hh();
  }
  function FS(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return _r(ls);
  }
  function XS(t, n) {
    if (t === "click") return _r(n);
  }
  function KS(t, n) {
    if (t === "input" || t === "change") return _r(n);
  }
  function QS(t, n) {
    return (t === n && (t !== 0 || 1 / t === 1 / n)) || (t !== t && n !== n);
  }
  var Re = typeof Object.is == "function" ? Object.is : QS;
  function us(t, n) {
    if (Re(t, n)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof n != "object" ||
      n === null
    )
      return !1;
    var a = Object.keys(t),
      r = Object.keys(n);
    if (a.length !== r.length) return !1;
    for (r = 0; r < a.length; r++) {
      var l = a[r];
      if (!rn.call(n, l) || !Re(t[l], n[l])) return !1;
    }
    return !0;
  }
  function Gh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Yh(t, n) {
    var a = Gh(t);
    t = 0;
    for (var r; a; ) {
      if (a.nodeType === 3) {
        if (((r = t + a.textContent.length), t <= n && r >= n))
          return { node: a, offset: n - t };
        t = r;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Gh(a);
    }
  }
  function Fh(t, n) {
    return t && n
      ? t === n
        ? !0
        : t && t.nodeType === 3
        ? !1
        : n && n.nodeType === 3
        ? Fh(t, n.parentNode)
        : "contains" in t
        ? t.contains(n)
        : t.compareDocumentPosition
        ? !!(t.compareDocumentPosition(n) & 16)
        : !1
      : !1;
  }
  function Xh(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var n = Rr(t.document); n instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof n.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = n.contentWindow;
      else break;
      n = Rr(t.document);
    }
    return n;
  }
  function eu(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      n &&
      ((n === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        n === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var ZS = xn && "documentMode" in document && 11 >= document.documentMode,
    ra = null,
    nu = null,
    cs = null,
    iu = !1;
  function Kh(t, n, a) {
    var r =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    iu ||
      ra == null ||
      ra !== Rr(r) ||
      ((r = ra),
      "selectionStart" in r && eu(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (cs && us(cs, r)) ||
        ((cs = r),
        (r = bo(nu, "onSelect")),
        0 < r.length &&
          ((n = new Nr("onSelect", "select", null, n, a)),
          t.push({ event: n, listeners: r }),
          (n.target = ra))));
  }
  function Ai(t, n) {
    var a = {};
    return (
      (a[t.toLowerCase()] = n.toLowerCase()),
      (a["Webkit" + t] = "webkit" + n),
      (a["Moz" + t] = "moz" + n),
      a
    );
  }
  var oa = {
      animationend: Ai("Animation", "AnimationEnd"),
      animationiteration: Ai("Animation", "AnimationIteration"),
      animationstart: Ai("Animation", "AnimationStart"),
      transitionrun: Ai("Transition", "TransitionRun"),
      transitionstart: Ai("Transition", "TransitionStart"),
      transitioncancel: Ai("Transition", "TransitionCancel"),
      transitionend: Ai("Transition", "TransitionEnd"),
    },
    au = {},
    Qh = {};
  xn &&
    ((Qh = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete oa.animationend.animation,
      delete oa.animationiteration.animation,
      delete oa.animationstart.animation),
    "TransitionEvent" in window || delete oa.transitionend.transition);
  function Ri(t) {
    if (au[t]) return au[t];
    if (!oa[t]) return t;
    var n = oa[t],
      a;
    for (a in n) if (n.hasOwnProperty(a) && a in Qh) return (au[t] = n[a]);
    return t;
  }
  var Zh = Ri("animationend"),
    Ih = Ri("animationiteration"),
    Wh = Ri("animationstart"),
    IS = Ri("transitionrun"),
    WS = Ri("transitionstart"),
    JS = Ri("transitioncancel"),
    Jh = Ri("transitionend"),
    $h = new Map(),
    su =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  su.push("scrollEnd");
  function Qe(t, n) {
    $h.set(t, n), Ti(n, [t]);
  }
  var tm = new WeakMap();
  function ke(t, n) {
    if (typeof t == "object" && t !== null) {
      var a = tm.get(t);
      return a !== void 0
        ? a
        : ((n = { value: t, source: n, stack: yh(n) }), tm.set(t, n), n);
    }
    return { value: t, source: n, stack: yh(n) };
  }
  var Ue = [],
    la = 0,
    ru = 0;
  function Vr() {
    for (var t = la, n = (ru = la = 0); n < t; ) {
      var a = Ue[n];
      Ue[n++] = null;
      var r = Ue[n];
      Ue[n++] = null;
      var l = Ue[n];
      Ue[n++] = null;
      var c = Ue[n];
      if (((Ue[n++] = null), r !== null && l !== null)) {
        var g = r.pending;
        g === null ? (l.next = l) : ((l.next = g.next), (g.next = l)),
          (r.pending = l);
      }
      c !== 0 && em(a, l, c);
    }
  }
  function zr(t, n, a, r) {
    (Ue[la++] = t),
      (Ue[la++] = n),
      (Ue[la++] = a),
      (Ue[la++] = r),
      (ru |= r),
      (t.lanes |= r),
      (t = t.alternate),
      t !== null && (t.lanes |= r);
  }
  function ou(t, n, a, r) {
    return zr(t, n, a, r), Lr(t);
  }
  function ua(t, n) {
    return zr(t, null, null, n), Lr(t);
  }
  function em(t, n, a) {
    t.lanes |= a;
    var r = t.alternate;
    r !== null && (r.lanes |= a);
    for (var l = !1, c = t.return; c !== null; )
      (c.childLanes |= a),
        (r = c.alternate),
        r !== null && (r.childLanes |= a),
        c.tag === 22 &&
          ((t = c.stateNode), t === null || t._visibility & 1 || (l = !0)),
        (t = c),
        (c = c.return);
    return t.tag === 3
      ? ((c = t.stateNode),
        l &&
          n !== null &&
          ((l = 31 - Ae(a)),
          (t = c.hiddenUpdates),
          (r = t[l]),
          r === null ? (t[l] = [n]) : r.push(n),
          (n.lane = a | 536870912)),
        c)
      : null;
  }
  function Lr(t) {
    if (50 < zs) throw ((zs = 0), (hc = null), Error(o(185)));
    for (var n = t.return; n !== null; ) (t = n), (n = t.return);
    return t.tag === 3 ? t.stateNode : null;
  }
  var ca = {};
  function $S(t, n, a, r) {
    (this.tag = t),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = n),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Ce(t, n, a, r) {
    return new $S(t, n, a, r);
  }
  function lu(t) {
    return (t = t.prototype), !(!t || !t.isReactComponent);
  }
  function Sn(t, n) {
    var a = t.alternate;
    return (
      a === null
        ? ((a = Ce(t.tag, n, t.key, t.mode)),
          (a.elementType = t.elementType),
          (a.type = t.type),
          (a.stateNode = t.stateNode),
          (a.alternate = t),
          (t.alternate = a))
        : ((a.pendingProps = n),
          (a.type = t.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = t.flags & 65011712),
      (a.childLanes = t.childLanes),
      (a.lanes = t.lanes),
      (a.child = t.child),
      (a.memoizedProps = t.memoizedProps),
      (a.memoizedState = t.memoizedState),
      (a.updateQueue = t.updateQueue),
      (n = t.dependencies),
      (a.dependencies =
        n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
      (a.sibling = t.sibling),
      (a.index = t.index),
      (a.ref = t.ref),
      (a.refCleanup = t.refCleanup),
      a
    );
  }
  function nm(t, n) {
    t.flags &= 65011714;
    var a = t.alternate;
    return (
      a === null
        ? ((t.childLanes = 0),
          (t.lanes = n),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = a.childLanes),
          (t.lanes = a.lanes),
          (t.child = a.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = a.memoizedProps),
          (t.memoizedState = a.memoizedState),
          (t.updateQueue = a.updateQueue),
          (t.type = a.type),
          (n = a.dependencies),
          (t.dependencies =
            n === null
              ? null
              : { lanes: n.lanes, firstContext: n.firstContext })),
      t
    );
  }
  function Pr(t, n, a, r, l, c) {
    var g = 0;
    if (((r = t), typeof t == "function")) lu(t) && (g = 1);
    else if (typeof t == "string")
      g = eT(t, a, rt.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
        ? 27
        : 5;
    else
      t: switch (t) {
        case tt:
          return (t = Ce(31, a, n, l)), (t.elementType = tt), (t.lanes = c), t;
        case T:
          return Ci(a.children, l, c, n);
        case C:
          (g = 8), (l |= 24);
          break;
        case M:
          return (
            (t = Ce(12, a, n, l | 2)), (t.elementType = M), (t.lanes = c), t
          );
        case U:
          return (t = Ce(13, a, n, l)), (t.elementType = U), (t.lanes = c), t;
        case K:
          return (t = Ce(19, a, n, l)), (t.elementType = K), (t.lanes = c), t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case N:
              case j:
                g = 10;
                break t;
              case z:
                g = 9;
                break t;
              case B:
                g = 11;
                break t;
              case Z:
                g = 14;
                break t;
              case H:
                (g = 16), (r = null);
                break t;
            }
          (g = 29),
            (a = Error(o(130, t === null ? "null" : typeof t, ""))),
            (r = null);
      }
    return (
      (n = Ce(g, a, n, l)), (n.elementType = t), (n.type = r), (n.lanes = c), n
    );
  }
  function Ci(t, n, a, r) {
    return (t = Ce(7, t, r, n)), (t.lanes = a), t;
  }
  function uu(t, n, a) {
    return (t = Ce(6, t, null, n)), (t.lanes = a), t;
  }
  function cu(t, n, a) {
    return (
      (n = Ce(4, t.children !== null ? t.children : [], t.key, n)),
      (n.lanes = a),
      (n.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      n
    );
  }
  var fa = [],
    da = 0,
    kr = null,
    Ur = 0,
    Be = [],
    He = 0,
    Mi = null,
    wn = 1,
    Tn = "";
  function Oi(t, n) {
    (fa[da++] = Ur), (fa[da++] = kr), (kr = t), (Ur = n);
  }
  function im(t, n, a) {
    (Be[He++] = wn), (Be[He++] = Tn), (Be[He++] = Mi), (Mi = t);
    var r = wn;
    t = Tn;
    var l = 32 - Ae(r) - 1;
    (r &= ~(1 << l)), (a += 1);
    var c = 32 - Ae(n) + l;
    if (30 < c) {
      var g = l - (l % 5);
      (c = (r & ((1 << g) - 1)).toString(32)),
        (r >>= g),
        (l -= g),
        (wn = (1 << (32 - Ae(n) + l)) | (a << l) | r),
        (Tn = c + t);
    } else (wn = (1 << c) | (a << l) | r), (Tn = t);
  }
  function fu(t) {
    t.return !== null && (Oi(t, 1), im(t, 1, 0));
  }
  function du(t) {
    for (; t === kr; )
      (kr = fa[--da]), (fa[da] = null), (Ur = fa[--da]), (fa[da] = null);
    for (; t === Mi; )
      (Mi = Be[--He]),
        (Be[He] = null),
        (Tn = Be[--He]),
        (Be[He] = null),
        (wn = Be[--He]),
        (Be[He] = null);
  }
  var fe = null,
    Bt = null,
    At = !1,
    Di = null,
    ln = !1,
    hu = Error(o(519));
  function Ni(t) {
    var n = Error(o(418, ""));
    throw (hs(ke(n, t)), hu);
  }
  function am(t) {
    var n = t.stateNode,
      a = t.type,
      r = t.memoizedProps;
    switch (((n[oe] = t), (n[ye] = r), a)) {
      case "dialog":
        St("cancel", n), St("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        St("load", n);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ps.length; a++) St(Ps[a], n);
        break;
      case "source":
        St("error", n);
        break;
      case "img":
      case "image":
      case "link":
        St("error", n), St("load", n);
        break;
      case "details":
        St("toggle", n);
        break;
      case "input":
        St("invalid", n),
          bh(
            n,
            r.value,
            r.defaultValue,
            r.checked,
            r.defaultChecked,
            r.type,
            r.name,
            !0
          ),
          Ar(n);
        break;
      case "select":
        St("invalid", n);
        break;
      case "textarea":
        St("invalid", n), Sh(n, r.value, r.defaultValue, r.children), Ar(n);
    }
    (a = r.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      n.textContent === "" + a ||
      r.suppressHydrationWarning === !0 ||
      Sy(n.textContent, a)
        ? (r.popover != null && (St("beforetoggle", n), St("toggle", n)),
          r.onScroll != null && St("scroll", n),
          r.onScrollEnd != null && St("scrollend", n),
          r.onClick != null && (n.onclick = xo),
          (n = !0))
        : (n = !1),
      n || Ni(t);
  }
  function sm(t) {
    for (fe = t.return; fe; )
      switch (fe.tag) {
        case 5:
        case 13:
          ln = !1;
          return;
        case 27:
        case 3:
          ln = !0;
          return;
        default:
          fe = fe.return;
      }
  }
  function fs(t) {
    if (t !== fe) return !1;
    if (!At) return sm(t), (At = !0), !1;
    var n = t.tag,
      a;
    if (
      ((a = n !== 3 && n !== 27) &&
        ((a = n === 5) &&
          ((a = t.type),
          (a =
            !(a !== "form" && a !== "button") || Oc(t.type, t.memoizedProps))),
        (a = !a)),
      a && Bt && Ni(t),
      sm(t),
      n === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      t: {
        for (t = t.nextSibling, n = 0; t; ) {
          if (t.nodeType === 8)
            if (((a = t.data), a === "/$")) {
              if (n === 0) {
                Bt = Ie(t.nextSibling);
                break t;
              }
              n--;
            } else (a !== "$" && a !== "$!" && a !== "$?") || n++;
          t = t.nextSibling;
        }
        Bt = null;
      }
    } else
      n === 27
        ? ((n = Bt), si(t.type) ? ((t = _c), (_c = null), (Bt = t)) : (Bt = n))
        : (Bt = fe ? Ie(t.stateNode.nextSibling) : null);
    return !0;
  }
  function ds() {
    (Bt = fe = null), (At = !1);
  }
  function rm() {
    var t = Di;
    return (
      t !== null &&
        (xe === null ? (xe = t) : xe.push.apply(xe, t), (Di = null)),
      t
    );
  }
  function hs(t) {
    Di === null ? (Di = [t]) : Di.push(t);
  }
  var mu = G(null),
    ji = null,
    En = null;
  function Yn(t, n, a) {
    I(mu, n._currentValue), (n._currentValue = a);
  }
  function An(t) {
    (t._currentValue = mu.current), W(mu);
  }
  function pu(t, n, a) {
    for (; t !== null; ) {
      var r = t.alternate;
      if (
        ((t.childLanes & n) !== n
          ? ((t.childLanes |= n), r !== null && (r.childLanes |= n))
          : r !== null && (r.childLanes & n) !== n && (r.childLanes |= n),
        t === a)
      )
        break;
      t = t.return;
    }
  }
  function yu(t, n, a, r) {
    var l = t.child;
    for (l !== null && (l.return = t); l !== null; ) {
      var c = l.dependencies;
      if (c !== null) {
        var g = l.child;
        c = c.firstContext;
        t: for (; c !== null; ) {
          var x = c;
          c = l;
          for (var A = 0; A < n.length; A++)
            if (x.context === n[A]) {
              (c.lanes |= a),
                (x = c.alternate),
                x !== null && (x.lanes |= a),
                pu(c.return, a, t),
                r || (g = null);
              break t;
            }
          c = x.next;
        }
      } else if (l.tag === 18) {
        if (((g = l.return), g === null)) throw Error(o(341));
        (g.lanes |= a),
          (c = g.alternate),
          c !== null && (c.lanes |= a),
          pu(g, a, t),
          (g = null);
      } else g = l.child;
      if (g !== null) g.return = l;
      else
        for (g = l; g !== null; ) {
          if (g === t) {
            g = null;
            break;
          }
          if (((l = g.sibling), l !== null)) {
            (l.return = g.return), (g = l);
            break;
          }
          g = g.return;
        }
      l = g;
    }
  }
  function ms(t, n, a, r) {
    t = null;
    for (var l = n, c = !1; l !== null; ) {
      if (!c) {
        if ((l.flags & 524288) !== 0) c = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var g = l.alternate;
        if (g === null) throw Error(o(387));
        if (((g = g.memoizedProps), g !== null)) {
          var x = l.type;
          Re(l.pendingProps.value, g.value) ||
            (t !== null ? t.push(x) : (t = [x]));
        }
      } else if (l === Lt.current) {
        if (((g = l.alternate), g === null)) throw Error(o(387));
        g.memoizedState.memoizedState !== l.memoizedState.memoizedState &&
          (t !== null ? t.push(Gs) : (t = [Gs]));
      }
      l = l.return;
    }
    t !== null && yu(n, t, a, r), (n.flags |= 262144);
  }
  function Br(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Re(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function _i(t) {
    (ji = t),
      (En = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null);
  }
  function le(t) {
    return om(ji, t);
  }
  function Hr(t, n) {
    return ji === null && _i(t), om(t, n);
  }
  function om(t, n) {
    var a = n._currentValue;
    if (((n = { context: n, memoizedValue: a, next: null }), En === null)) {
      if (t === null) throw Error(o(308));
      (En = n),
        (t.dependencies = { lanes: 0, firstContext: n }),
        (t.flags |= 524288);
    } else En = En.next = n;
    return a;
  }
  var tw =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              n = (this.signal = {
                aborted: !1,
                addEventListener: function (a, r) {
                  t.push(r);
                },
              });
            this.abort = function () {
              (n.aborted = !0),
                t.forEach(function (a) {
                  return a();
                });
            };
          },
    ew = e.unstable_scheduleCallback,
    nw = e.unstable_NormalPriority,
    Qt = {
      $$typeof: j,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function gu() {
    return { controller: new tw(), data: new Map(), refCount: 0 };
  }
  function ps(t) {
    t.refCount--,
      t.refCount === 0 &&
        ew(nw, function () {
          t.controller.abort();
        });
  }
  var ys = null,
    vu = 0,
    ha = 0,
    ma = null;
  function iw(t, n) {
    if (ys === null) {
      var a = (ys = []);
      (vu = 0),
        (ha = xc()),
        (ma = {
          status: "pending",
          value: void 0,
          then: function (r) {
            a.push(r);
          },
        });
    }
    return vu++, n.then(lm, lm), n;
  }
  function lm() {
    if (--vu === 0 && ys !== null) {
      ma !== null && (ma.status = "fulfilled");
      var t = ys;
      (ys = null), (ha = 0), (ma = null);
      for (var n = 0; n < t.length; n++) (0, t[n])();
    }
  }
  function aw(t, n) {
    var a = [],
      r = {
        status: "pending",
        value: null,
        reason: null,
        then: function (l) {
          a.push(l);
        },
      };
    return (
      t.then(
        function () {
          (r.status = "fulfilled"), (r.value = n);
          for (var l = 0; l < a.length; l++) (0, a[l])(n);
        },
        function (l) {
          for (r.status = "rejected", r.reason = l, l = 0; l < a.length; l++)
            (0, a[l])(void 0);
        }
      ),
      r
    );
  }
  var um = _.S;
  _.S = function (t, n) {
    typeof n == "object" &&
      n !== null &&
      typeof n.then == "function" &&
      iw(t, n),
      um !== null && um(t, n);
  };
  var Vi = G(null);
  function bu() {
    var t = Vi.current;
    return t !== null ? t : Vt.pooledCache;
  }
  function qr(t, n) {
    n === null ? I(Vi, Vi.current) : I(Vi, n.pool);
  }
  function cm() {
    var t = bu();
    return t === null ? null : { parent: Qt._currentValue, pool: t };
  }
  var gs = Error(o(460)),
    fm = Error(o(474)),
    Gr = Error(o(542)),
    xu = { then: function () {} };
  function dm(t) {
    return (t = t.status), t === "fulfilled" || t === "rejected";
  }
  function Yr() {}
  function hm(t, n, a) {
    switch (
      ((a = t[a]),
      a === void 0 ? t.push(n) : a !== n && (n.then(Yr, Yr), (n = a)),
      n.status)
    ) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw ((t = n.reason), pm(t), t);
      default:
        if (typeof n.status == "string") n.then(Yr, Yr);
        else {
          if (((t = Vt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(o(482));
          (t = n),
            (t.status = "pending"),
            t.then(
              function (r) {
                if (n.status === "pending") {
                  var l = n;
                  (l.status = "fulfilled"), (l.value = r);
                }
              },
              function (r) {
                if (n.status === "pending") {
                  var l = n;
                  (l.status = "rejected"), (l.reason = r);
                }
              }
            );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw ((t = n.reason), pm(t), t);
        }
        throw ((vs = n), gs);
    }
  }
  var vs = null;
  function mm() {
    if (vs === null) throw Error(o(459));
    var t = vs;
    return (vs = null), t;
  }
  function pm(t) {
    if (t === gs || t === Gr) throw Error(o(483));
  }
  var Fn = !1;
  function Su(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function wu(t, n) {
    (t = t.updateQueue),
      n.updateQueue === t &&
        (n.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        });
  }
  function Xn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Kn(t, n, a) {
    var r = t.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (Mt & 2) !== 0)) {
      var l = r.pending;
      return (
        l === null ? (n.next = n) : ((n.next = l.next), (l.next = n)),
        (r.pending = n),
        (n = Lr(t)),
        em(t, null, a),
        n
      );
    }
    return zr(t, r, n, a), Lr(t);
  }
  function bs(t, n, a) {
    if (
      ((n = n.updateQueue), n !== null && ((n = n.shared), (a & 4194048) !== 0))
    ) {
      var r = n.lanes;
      (r &= t.pendingLanes), (a |= r), (n.lanes = a), lh(t, a);
    }
  }
  function Tu(t, n) {
    var a = t.updateQueue,
      r = t.alternate;
    if (r !== null && ((r = r.updateQueue), a === r)) {
      var l = null,
        c = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var g = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          c === null ? (l = c = g) : (c = c.next = g), (a = a.next);
        } while (a !== null);
        c === null ? (l = c = n) : (c = c.next = n);
      } else l = c = n;
      (a = {
        baseState: r.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: c,
        shared: r.shared,
        callbacks: r.callbacks,
      }),
        (t.updateQueue = a);
      return;
    }
    (t = a.lastBaseUpdate),
      t === null ? (a.firstBaseUpdate = n) : (t.next = n),
      (a.lastBaseUpdate = n);
  }
  var Eu = !1;
  function xs() {
    if (Eu) {
      var t = ma;
      if (t !== null) throw t;
    }
  }
  function Ss(t, n, a, r) {
    Eu = !1;
    var l = t.updateQueue;
    Fn = !1;
    var c = l.firstBaseUpdate,
      g = l.lastBaseUpdate,
      x = l.shared.pending;
    if (x !== null) {
      l.shared.pending = null;
      var A = x,
        L = A.next;
      (A.next = null), g === null ? (c = L) : (g.next = L), (g = A);
      var q = t.alternate;
      q !== null &&
        ((q = q.updateQueue),
        (x = q.lastBaseUpdate),
        x !== g &&
          (x === null ? (q.firstBaseUpdate = L) : (x.next = L),
          (q.lastBaseUpdate = A)));
    }
    if (c !== null) {
      var X = l.baseState;
      (g = 0), (q = L = A = null), (x = c);
      do {
        var P = x.lane & -536870913,
          k = P !== x.lane;
        if (k ? (Tt & P) === P : (r & P) === P) {
          P !== 0 && P === ha && (Eu = !0),
            q !== null &&
              (q = q.next =
                {
                  lane: 0,
                  tag: x.tag,
                  payload: x.payload,
                  callback: null,
                  next: null,
                });
          t: {
            var mt = t,
              lt = x;
            P = n;
            var jt = a;
            switch (lt.tag) {
              case 1:
                if (((mt = lt.payload), typeof mt == "function")) {
                  X = mt.call(jt, X, P);
                  break t;
                }
                X = mt;
                break t;
              case 3:
                mt.flags = (mt.flags & -65537) | 128;
              case 0:
                if (
                  ((mt = lt.payload),
                  (P = typeof mt == "function" ? mt.call(jt, X, P) : mt),
                  P == null)
                )
                  break t;
                X = y({}, X, P);
                break t;
              case 2:
                Fn = !0;
            }
          }
          (P = x.callback),
            P !== null &&
              ((t.flags |= 64),
              k && (t.flags |= 8192),
              (k = l.callbacks),
              k === null ? (l.callbacks = [P]) : k.push(P));
        } else
          (k = {
            lane: P,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null,
          }),
            q === null ? ((L = q = k), (A = X)) : (q = q.next = k),
            (g |= P);
        if (((x = x.next), x === null)) {
          if (((x = l.shared.pending), x === null)) break;
          (k = x),
            (x = k.next),
            (k.next = null),
            (l.lastBaseUpdate = k),
            (l.shared.pending = null);
        }
      } while (!0);
      q === null && (A = X),
        (l.baseState = A),
        (l.firstBaseUpdate = L),
        (l.lastBaseUpdate = q),
        c === null && (l.shared.lanes = 0),
        (ei |= g),
        (t.lanes = g),
        (t.memoizedState = X);
    }
  }
  function ym(t, n) {
    if (typeof t != "function") throw Error(o(191, t));
    t.call(n);
  }
  function gm(t, n) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++) ym(a[t], n);
  }
  var pa = G(null),
    Fr = G(0);
  function vm(t, n) {
    (t = jn), I(Fr, t), I(pa, n), (jn = t | n.baseLanes);
  }
  function Au() {
    I(Fr, jn), I(pa, pa.current);
  }
  function Ru() {
    (jn = Fr.current), W(pa), W(Fr);
  }
  var Qn = 0,
    gt = null,
    Dt = null,
    Ft = null,
    Xr = !1,
    ya = !1,
    zi = !1,
    Kr = 0,
    ws = 0,
    ga = null,
    sw = 0;
  function Gt() {
    throw Error(o(321));
  }
  function Cu(t, n) {
    if (n === null) return !1;
    for (var a = 0; a < n.length && a < t.length; a++)
      if (!Re(t[a], n[a])) return !1;
    return !0;
  }
  function Mu(t, n, a, r, l, c) {
    return (
      (Qn = c),
      (gt = n),
      (n.memoizedState = null),
      (n.updateQueue = null),
      (n.lanes = 0),
      (_.H = t === null || t.memoizedState === null ? ep : np),
      (zi = !1),
      (c = a(r, l)),
      (zi = !1),
      ya && (c = xm(n, a, r, l)),
      bm(t),
      c
    );
  }
  function bm(t) {
    _.H = $r;
    var n = Dt !== null && Dt.next !== null;
    if (((Qn = 0), (Ft = Dt = gt = null), (Xr = !1), (ws = 0), (ga = null), n))
      throw Error(o(300));
    t === null ||
      te ||
      ((t = t.dependencies), t !== null && Br(t) && (te = !0));
  }
  function xm(t, n, a, r) {
    gt = t;
    var l = 0;
    do {
      if ((ya && (ga = null), (ws = 0), (ya = !1), 25 <= l))
        throw Error(o(301));
      if (((l += 1), (Ft = Dt = null), t.updateQueue != null)) {
        var c = t.updateQueue;
        (c.lastEffect = null),
          (c.events = null),
          (c.stores = null),
          c.memoCache != null && (c.memoCache.index = 0);
      }
      (_.H = dw), (c = n(a, r));
    } while (ya);
    return c;
  }
  function rw() {
    var t = _.H,
      n = t.useState()[0];
    return (
      (n = typeof n.then == "function" ? Ts(n) : n),
      (t = t.useState()[0]),
      (Dt !== null ? Dt.memoizedState : null) !== t && (gt.flags |= 1024),
      n
    );
  }
  function Ou() {
    var t = Kr !== 0;
    return (Kr = 0), t;
  }
  function Du(t, n, a) {
    (n.updateQueue = t.updateQueue), (n.flags &= -2053), (t.lanes &= ~a);
  }
  function Nu(t) {
    if (Xr) {
      for (t = t.memoizedState; t !== null; ) {
        var n = t.queue;
        n !== null && (n.pending = null), (t = t.next);
      }
      Xr = !1;
    }
    (Qn = 0), (Ft = Dt = gt = null), (ya = !1), (ws = Kr = 0), (ga = null);
  }
  function ve() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Ft === null ? (gt.memoizedState = Ft = t) : (Ft = Ft.next = t), Ft;
  }
  function Xt() {
    if (Dt === null) {
      var t = gt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Dt.next;
    var n = Ft === null ? gt.memoizedState : Ft.next;
    if (n !== null) (Ft = n), (Dt = t);
    else {
      if (t === null)
        throw gt.alternate === null ? Error(o(467)) : Error(o(310));
      (Dt = t),
        (t = {
          memoizedState: Dt.memoizedState,
          baseState: Dt.baseState,
          baseQueue: Dt.baseQueue,
          queue: Dt.queue,
          next: null,
        }),
        Ft === null ? (gt.memoizedState = Ft = t) : (Ft = Ft.next = t);
    }
    return Ft;
  }
  function ju() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ts(t) {
    var n = ws;
    return (
      (ws += 1),
      ga === null && (ga = []),
      (t = hm(ga, t, n)),
      (n = gt),
      (Ft === null ? n.memoizedState : Ft.next) === null &&
        ((n = n.alternate),
        (_.H = n === null || n.memoizedState === null ? ep : np)),
      t
    );
  }
  function Qr(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ts(t);
      if (t.$$typeof === j) return le(t);
    }
    throw Error(o(438, String(t)));
  }
  function _u(t) {
    var n = null,
      a = gt.updateQueue;
    if ((a !== null && (n = a.memoCache), n == null)) {
      var r = gt.alternate;
      r !== null &&
        ((r = r.updateQueue),
        r !== null &&
          ((r = r.memoCache),
          r != null &&
            (n = {
              data: r.data.map(function (l) {
                return l.slice();
              }),
              index: 0,
            })));
    }
    if (
      (n == null && (n = { data: [], index: 0 }),
      a === null && ((a = ju()), (gt.updateQueue = a)),
      (a.memoCache = n),
      (a = n.data[n.index]),
      a === void 0)
    )
      for (a = n.data[n.index] = Array(t), r = 0; r < t; r++) a[r] = ut;
    return n.index++, a;
  }
  function Rn(t, n) {
    return typeof n == "function" ? n(t) : n;
  }
  function Zr(t) {
    var n = Xt();
    return Vu(n, Dt, t);
  }
  function Vu(t, n, a) {
    var r = t.queue;
    if (r === null) throw Error(o(311));
    r.lastRenderedReducer = a;
    var l = t.baseQueue,
      c = r.pending;
    if (c !== null) {
      if (l !== null) {
        var g = l.next;
        (l.next = c.next), (c.next = g);
      }
      (n.baseQueue = l = c), (r.pending = null);
    }
    if (((c = t.baseState), l === null)) t.memoizedState = c;
    else {
      n = l.next;
      var x = (g = null),
        A = null,
        L = n,
        q = !1;
      do {
        var X = L.lane & -536870913;
        if (X !== L.lane ? (Tt & X) === X : (Qn & X) === X) {
          var P = L.revertLane;
          if (P === 0)
            A !== null &&
              (A = A.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: L.action,
                  hasEagerState: L.hasEagerState,
                  eagerState: L.eagerState,
                  next: null,
                }),
              X === ha && (q = !0);
          else if ((Qn & P) === P) {
            (L = L.next), P === ha && (q = !0);
            continue;
          } else
            (X = {
              lane: 0,
              revertLane: L.revertLane,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null,
            }),
              A === null ? ((x = A = X), (g = c)) : (A = A.next = X),
              (gt.lanes |= P),
              (ei |= P);
          (X = L.action),
            zi && a(c, X),
            (c = L.hasEagerState ? L.eagerState : a(c, X));
        } else
          (P = {
            lane: X,
            revertLane: L.revertLane,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null,
          }),
            A === null ? ((x = A = P), (g = c)) : (A = A.next = P),
            (gt.lanes |= X),
            (ei |= X);
        L = L.next;
      } while (L !== null && L !== n);
      if (
        (A === null ? (g = c) : (A.next = x),
        !Re(c, t.memoizedState) && ((te = !0), q && ((a = ma), a !== null)))
      )
        throw a;
      (t.memoizedState = c),
        (t.baseState = g),
        (t.baseQueue = A),
        (r.lastRenderedState = c);
    }
    return l === null && (r.lanes = 0), [t.memoizedState, r.dispatch];
  }
  function zu(t) {
    var n = Xt(),
      a = n.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = t;
    var r = a.dispatch,
      l = a.pending,
      c = n.memoizedState;
    if (l !== null) {
      a.pending = null;
      var g = (l = l.next);
      do (c = t(c, g.action)), (g = g.next);
      while (g !== l);
      Re(c, n.memoizedState) || (te = !0),
        (n.memoizedState = c),
        n.baseQueue === null && (n.baseState = c),
        (a.lastRenderedState = c);
    }
    return [c, r];
  }
  function Sm(t, n, a) {
    var r = gt,
      l = Xt(),
      c = At;
    if (c) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = n();
    var g = !Re((Dt || l).memoizedState, a);
    g && ((l.memoizedState = a), (te = !0)), (l = l.queue);
    var x = Em.bind(null, r, l, t);
    if (
      (Es(2048, 8, x, [t]),
      l.getSnapshot !== n || g || (Ft !== null && Ft.memoizedState.tag & 1))
    ) {
      if (
        ((r.flags |= 2048),
        va(9, Ir(), Tm.bind(null, r, l, a, n), null),
        Vt === null)
      )
        throw Error(o(349));
      c || (Qn & 124) !== 0 || wm(r, n, a);
    }
    return a;
  }
  function wm(t, n, a) {
    (t.flags |= 16384),
      (t = { getSnapshot: n, value: a }),
      (n = gt.updateQueue),
      n === null
        ? ((n = ju()), (gt.updateQueue = n), (n.stores = [t]))
        : ((a = n.stores), a === null ? (n.stores = [t]) : a.push(t));
  }
  function Tm(t, n, a, r) {
    (n.value = a), (n.getSnapshot = r), Am(n) && Rm(t);
  }
  function Em(t, n, a) {
    return a(function () {
      Am(n) && Rm(t);
    });
  }
  function Am(t) {
    var n = t.getSnapshot;
    t = t.value;
    try {
      var a = n();
      return !Re(t, a);
    } catch {
      return !0;
    }
  }
  function Rm(t) {
    var n = ua(t, 2);
    n !== null && je(n, t, 2);
  }
  function Lu(t) {
    var n = ve();
    if (typeof t == "function") {
      var a = t;
      if (((t = a()), zi)) {
        Hn(!0);
        try {
          a();
        } finally {
          Hn(!1);
        }
      }
    }
    return (
      (n.memoizedState = n.baseState = t),
      (n.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rn,
        lastRenderedState: t,
      }),
      n
    );
  }
  function Cm(t, n, a, r) {
    return (t.baseState = a), Vu(t, Dt, typeof r == "function" ? r : Rn);
  }
  function ow(t, n, a, r, l) {
    if (Jr(t)) throw Error(o(485));
    if (((t = n.action), t !== null)) {
      var c = {
        payload: l,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (g) {
          c.listeners.push(g);
        },
      };
      _.T !== null ? a(!0) : (c.isTransition = !1),
        r(c),
        (a = n.pending),
        a === null
          ? ((c.next = n.pending = c), Mm(n, c))
          : ((c.next = a.next), (n.pending = a.next = c));
    }
  }
  function Mm(t, n) {
    var a = n.action,
      r = n.payload,
      l = t.state;
    if (n.isTransition) {
      var c = _.T,
        g = {};
      _.T = g;
      try {
        var x = a(l, r),
          A = _.S;
        A !== null && A(g, x), Om(t, n, x);
      } catch (L) {
        Pu(t, n, L);
      } finally {
        _.T = c;
      }
    } else
      try {
        (c = a(l, r)), Om(t, n, c);
      } catch (L) {
        Pu(t, n, L);
      }
  }
  function Om(t, n, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (r) {
            Dm(t, n, r);
          },
          function (r) {
            return Pu(t, n, r);
          }
        )
      : Dm(t, n, a);
  }
  function Dm(t, n, a) {
    (n.status = "fulfilled"),
      (n.value = a),
      Nm(n),
      (t.state = a),
      (n = t.pending),
      n !== null &&
        ((a = n.next),
        a === n ? (t.pending = null) : ((a = a.next), (n.next = a), Mm(t, a)));
  }
  function Pu(t, n, a) {
    var r = t.pending;
    if (((t.pending = null), r !== null)) {
      r = r.next;
      do (n.status = "rejected"), (n.reason = a), Nm(n), (n = n.next);
      while (n !== r);
    }
    t.action = null;
  }
  function Nm(t) {
    t = t.listeners;
    for (var n = 0; n < t.length; n++) (0, t[n])();
  }
  function jm(t, n) {
    return n;
  }
  function _m(t, n) {
    if (At) {
      var a = Vt.formState;
      if (a !== null) {
        t: {
          var r = gt;
          if (At) {
            if (Bt) {
              e: {
                for (var l = Bt, c = ln; l.nodeType !== 8; ) {
                  if (!c) {
                    l = null;
                    break e;
                  }
                  if (((l = Ie(l.nextSibling)), l === null)) {
                    l = null;
                    break e;
                  }
                }
                (c = l.data), (l = c === "F!" || c === "F" ? l : null);
              }
              if (l) {
                (Bt = Ie(l.nextSibling)), (r = l.data === "F!");
                break t;
              }
            }
            Ni(r);
          }
          r = !1;
        }
        r && (n = a[0]);
      }
    }
    return (
      (a = ve()),
      (a.memoizedState = a.baseState = n),
      (r = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jm,
        lastRenderedState: n,
      }),
      (a.queue = r),
      (a = Jm.bind(null, gt, r)),
      (r.dispatch = a),
      (r = Lu(!1)),
      (c = qu.bind(null, gt, !1, r.queue)),
      (r = ve()),
      (l = { state: n, dispatch: null, action: t, pending: null }),
      (r.queue = l),
      (a = ow.bind(null, gt, l, c, a)),
      (l.dispatch = a),
      (r.memoizedState = t),
      [n, a, !1]
    );
  }
  function Vm(t) {
    var n = Xt();
    return zm(n, Dt, t);
  }
  function zm(t, n, a) {
    if (
      ((n = Vu(t, n, jm)[0]),
      (t = Zr(Rn)[0]),
      typeof n == "object" && n !== null && typeof n.then == "function")
    )
      try {
        var r = Ts(n);
      } catch (g) {
        throw g === gs ? Gr : g;
      }
    else r = n;
    n = Xt();
    var l = n.queue,
      c = l.dispatch;
    return (
      a !== n.memoizedState &&
        ((gt.flags |= 2048), va(9, Ir(), lw.bind(null, l, a), null)),
      [r, c, t]
    );
  }
  function lw(t, n) {
    t.action = n;
  }
  function Lm(t) {
    var n = Xt(),
      a = Dt;
    if (a !== null) return zm(n, a, t);
    Xt(), (n = n.memoizedState), (a = Xt());
    var r = a.queue.dispatch;
    return (a.memoizedState = t), [n, r, !1];
  }
  function va(t, n, a, r) {
    return (
      (t = { tag: t, create: a, deps: r, inst: n, next: null }),
      (n = gt.updateQueue),
      n === null && ((n = ju()), (gt.updateQueue = n)),
      (a = n.lastEffect),
      a === null
        ? (n.lastEffect = t.next = t)
        : ((r = a.next), (a.next = t), (t.next = r), (n.lastEffect = t)),
      t
    );
  }
  function Ir() {
    return { destroy: void 0, resource: void 0 };
  }
  function Pm() {
    return Xt().memoizedState;
  }
  function Wr(t, n, a, r) {
    var l = ve();
    (r = r === void 0 ? null : r),
      (gt.flags |= t),
      (l.memoizedState = va(1 | n, Ir(), a, r));
  }
  function Es(t, n, a, r) {
    var l = Xt();
    r = r === void 0 ? null : r;
    var c = l.memoizedState.inst;
    Dt !== null && r !== null && Cu(r, Dt.memoizedState.deps)
      ? (l.memoizedState = va(n, c, a, r))
      : ((gt.flags |= t), (l.memoizedState = va(1 | n, c, a, r)));
  }
  function km(t, n) {
    Wr(8390656, 8, t, n);
  }
  function Um(t, n) {
    Es(2048, 8, t, n);
  }
  function Bm(t, n) {
    return Es(4, 2, t, n);
  }
  function Hm(t, n) {
    return Es(4, 4, t, n);
  }
  function qm(t, n) {
    if (typeof n == "function") {
      t = t();
      var a = n(t);
      return function () {
        typeof a == "function" ? a() : n(null);
      };
    }
    if (n != null)
      return (
        (t = t()),
        (n.current = t),
        function () {
          n.current = null;
        }
      );
  }
  function Gm(t, n, a) {
    (a = a != null ? a.concat([t]) : null), Es(4, 4, qm.bind(null, n, t), a);
  }
  function ku() {}
  function Ym(t, n) {
    var a = Xt();
    n = n === void 0 ? null : n;
    var r = a.memoizedState;
    return n !== null && Cu(n, r[1]) ? r[0] : ((a.memoizedState = [t, n]), t);
  }
  function Fm(t, n) {
    var a = Xt();
    n = n === void 0 ? null : n;
    var r = a.memoizedState;
    if (n !== null && Cu(n, r[1])) return r[0];
    if (((r = t()), zi)) {
      Hn(!0);
      try {
        t();
      } finally {
        Hn(!1);
      }
    }
    return (a.memoizedState = [r, n]), r;
  }
  function Uu(t, n, a) {
    return a === void 0 || (Qn & 1073741824) !== 0
      ? (t.memoizedState = n)
      : ((t.memoizedState = a), (t = Qp()), (gt.lanes |= t), (ei |= t), a);
  }
  function Xm(t, n, a, r) {
    return Re(a, n)
      ? a
      : pa.current !== null
      ? ((t = Uu(t, a, r)), Re(t, n) || (te = !0), t)
      : (Qn & 42) === 0
      ? ((te = !0), (t.memoizedState = a))
      : ((t = Qp()), (gt.lanes |= t), (ei |= t), n);
  }
  function Km(t, n, a, r, l) {
    var c = Q.p;
    Q.p = c !== 0 && 8 > c ? c : 8;
    var g = _.T,
      x = {};
    (_.T = x), qu(t, !1, n, a);
    try {
      var A = l(),
        L = _.S;
      if (
        (L !== null && L(x, A),
        A !== null && typeof A == "object" && typeof A.then == "function")
      ) {
        var q = aw(A, r);
        As(t, n, q, Ne(t));
      } else As(t, n, r, Ne(t));
    } catch (X) {
      As(t, n, { then: function () {}, status: "rejected", reason: X }, Ne());
    } finally {
      (Q.p = c), (_.T = g);
    }
  }
  function uw() {}
  function Bu(t, n, a, r) {
    if (t.tag !== 5) throw Error(o(476));
    var l = Qm(t).queue;
    Km(
      t,
      l,
      n,
      F,
      a === null
        ? uw
        : function () {
            return Zm(t), a(r);
          }
    );
  }
  function Qm(t) {
    var n = t.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: F,
      baseState: F,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rn,
        lastRenderedState: F,
      },
      next: null,
    };
    var a = {};
    return (
      (n.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Rn,
          lastRenderedState: a,
        },
        next: null,
      }),
      (t.memoizedState = n),
      (t = t.alternate),
      t !== null && (t.memoizedState = n),
      n
    );
  }
  function Zm(t) {
    var n = Qm(t).next.queue;
    As(t, n, {}, Ne());
  }
  function Hu() {
    return le(Gs);
  }
  function Im() {
    return Xt().memoizedState;
  }
  function Wm() {
    return Xt().memoizedState;
  }
  function cw(t) {
    for (var n = t.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var a = Ne();
          t = Xn(a);
          var r = Kn(n, t, a);
          r !== null && (je(r, n, a), bs(r, n, a)),
            (n = { cache: gu() }),
            (t.payload = n);
          return;
      }
      n = n.return;
    }
  }
  function fw(t, n, a) {
    var r = Ne();
    (a = {
      lane: r,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Jr(t)
        ? $m(n, a)
        : ((a = ou(t, n, a, r)), a !== null && (je(a, t, r), tp(a, n, r)));
  }
  function Jm(t, n, a) {
    var r = Ne();
    As(t, n, a, r);
  }
  function As(t, n, a, r) {
    var l = {
      lane: r,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Jr(t)) $m(n, l);
    else {
      var c = t.alternate;
      if (
        t.lanes === 0 &&
        (c === null || c.lanes === 0) &&
        ((c = n.lastRenderedReducer), c !== null)
      )
        try {
          var g = n.lastRenderedState,
            x = c(g, a);
          if (((l.hasEagerState = !0), (l.eagerState = x), Re(x, g)))
            return zr(t, n, l, 0), Vt === null && Vr(), !1;
        } catch {}
      if (((a = ou(t, n, l, r)), a !== null))
        return je(a, t, r), tp(a, n, r), !0;
    }
    return !1;
  }
  function qu(t, n, a, r) {
    if (
      ((r = {
        lane: 2,
        revertLane: xc(),
        action: r,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Jr(t))
    ) {
      if (n) throw Error(o(479));
    } else (n = ou(t, a, r, 2)), n !== null && je(n, t, 2);
  }
  function Jr(t) {
    var n = t.alternate;
    return t === gt || (n !== null && n === gt);
  }
  function $m(t, n) {
    ya = Xr = !0;
    var a = t.pending;
    a === null ? (n.next = n) : ((n.next = a.next), (a.next = n)),
      (t.pending = n);
  }
  function tp(t, n, a) {
    if ((a & 4194048) !== 0) {
      var r = n.lanes;
      (r &= t.pendingLanes), (a |= r), (n.lanes = a), lh(t, a);
    }
  }
  var $r = {
      readContext: le,
      use: Qr,
      useCallback: Gt,
      useContext: Gt,
      useEffect: Gt,
      useImperativeHandle: Gt,
      useLayoutEffect: Gt,
      useInsertionEffect: Gt,
      useMemo: Gt,
      useReducer: Gt,
      useRef: Gt,
      useState: Gt,
      useDebugValue: Gt,
      useDeferredValue: Gt,
      useTransition: Gt,
      useSyncExternalStore: Gt,
      useId: Gt,
      useHostTransitionStatus: Gt,
      useFormState: Gt,
      useActionState: Gt,
      useOptimistic: Gt,
      useMemoCache: Gt,
      useCacheRefresh: Gt,
    },
    ep = {
      readContext: le,
      use: Qr,
      useCallback: function (t, n) {
        return (ve().memoizedState = [t, n === void 0 ? null : n]), t;
      },
      useContext: le,
      useEffect: km,
      useImperativeHandle: function (t, n, a) {
        (a = a != null ? a.concat([t]) : null),
          Wr(4194308, 4, qm.bind(null, n, t), a);
      },
      useLayoutEffect: function (t, n) {
        return Wr(4194308, 4, t, n);
      },
      useInsertionEffect: function (t, n) {
        Wr(4, 2, t, n);
      },
      useMemo: function (t, n) {
        var a = ve();
        n = n === void 0 ? null : n;
        var r = t();
        if (zi) {
          Hn(!0);
          try {
            t();
          } finally {
            Hn(!1);
          }
        }
        return (a.memoizedState = [r, n]), r;
      },
      useReducer: function (t, n, a) {
        var r = ve();
        if (a !== void 0) {
          var l = a(n);
          if (zi) {
            Hn(!0);
            try {
              a(n);
            } finally {
              Hn(!1);
            }
          }
        } else l = n;
        return (
          (r.memoizedState = r.baseState = l),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: l,
          }),
          (r.queue = t),
          (t = t.dispatch = fw.bind(null, gt, t)),
          [r.memoizedState, t]
        );
      },
      useRef: function (t) {
        var n = ve();
        return (t = { current: t }), (n.memoizedState = t);
      },
      useState: function (t) {
        t = Lu(t);
        var n = t.queue,
          a = Jm.bind(null, gt, n);
        return (n.dispatch = a), [t.memoizedState, a];
      },
      useDebugValue: ku,
      useDeferredValue: function (t, n) {
        var a = ve();
        return Uu(a, t, n);
      },
      useTransition: function () {
        var t = Lu(!1);
        return (
          (t = Km.bind(null, gt, t.queue, !0, !1)),
          (ve().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, n, a) {
        var r = gt,
          l = ve();
        if (At) {
          if (a === void 0) throw Error(o(407));
          a = a();
        } else {
          if (((a = n()), Vt === null)) throw Error(o(349));
          (Tt & 124) !== 0 || wm(r, n, a);
        }
        l.memoizedState = a;
        var c = { value: a, getSnapshot: n };
        return (
          (l.queue = c),
          km(Em.bind(null, r, c, t), [t]),
          (r.flags |= 2048),
          va(9, Ir(), Tm.bind(null, r, c, a, n), null),
          a
        );
      },
      useId: function () {
        var t = ve(),
          n = Vt.identifierPrefix;
        if (At) {
          var a = Tn,
            r = wn;
          (a = (r & ~(1 << (32 - Ae(r) - 1))).toString(32) + a),
            (n = "«" + n + "R" + a),
            (a = Kr++),
            0 < a && (n += "H" + a.toString(32)),
            (n += "»");
        } else (a = sw++), (n = "«" + n + "r" + a.toString(32) + "»");
        return (t.memoizedState = n);
      },
      useHostTransitionStatus: Hu,
      useFormState: _m,
      useActionState: _m,
      useOptimistic: function (t) {
        var n = ve();
        n.memoizedState = n.baseState = t;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (n.queue = a),
          (n = qu.bind(null, gt, !0, a)),
          (a.dispatch = n),
          [t, n]
        );
      },
      useMemoCache: _u,
      useCacheRefresh: function () {
        return (ve().memoizedState = cw.bind(null, gt));
      },
    },
    np = {
      readContext: le,
      use: Qr,
      useCallback: Ym,
      useContext: le,
      useEffect: Um,
      useImperativeHandle: Gm,
      useInsertionEffect: Bm,
      useLayoutEffect: Hm,
      useMemo: Fm,
      useReducer: Zr,
      useRef: Pm,
      useState: function () {
        return Zr(Rn);
      },
      useDebugValue: ku,
      useDeferredValue: function (t, n) {
        var a = Xt();
        return Xm(a, Dt.memoizedState, t, n);
      },
      useTransition: function () {
        var t = Zr(Rn)[0],
          n = Xt().memoizedState;
        return [typeof t == "boolean" ? t : Ts(t), n];
      },
      useSyncExternalStore: Sm,
      useId: Im,
      useHostTransitionStatus: Hu,
      useFormState: Vm,
      useActionState: Vm,
      useOptimistic: function (t, n) {
        var a = Xt();
        return Cm(a, Dt, t, n);
      },
      useMemoCache: _u,
      useCacheRefresh: Wm,
    },
    dw = {
      readContext: le,
      use: Qr,
      useCallback: Ym,
      useContext: le,
      useEffect: Um,
      useImperativeHandle: Gm,
      useInsertionEffect: Bm,
      useLayoutEffect: Hm,
      useMemo: Fm,
      useReducer: zu,
      useRef: Pm,
      useState: function () {
        return zu(Rn);
      },
      useDebugValue: ku,
      useDeferredValue: function (t, n) {
        var a = Xt();
        return Dt === null ? Uu(a, t, n) : Xm(a, Dt.memoizedState, t, n);
      },
      useTransition: function () {
        var t = zu(Rn)[0],
          n = Xt().memoizedState;
        return [typeof t == "boolean" ? t : Ts(t), n];
      },
      useSyncExternalStore: Sm,
      useId: Im,
      useHostTransitionStatus: Hu,
      useFormState: Lm,
      useActionState: Lm,
      useOptimistic: function (t, n) {
        var a = Xt();
        return Dt !== null
          ? Cm(a, Dt, t, n)
          : ((a.baseState = t), [t, a.queue.dispatch]);
      },
      useMemoCache: _u,
      useCacheRefresh: Wm,
    },
    ba = null,
    Rs = 0;
  function to(t) {
    var n = Rs;
    return (Rs += 1), ba === null && (ba = []), hm(ba, t, n);
  }
  function Cs(t, n) {
    (n = n.props.ref), (t.ref = n !== void 0 ? n : null);
  }
  function eo(t, n) {
    throw n.$$typeof === v
      ? Error(o(525))
      : ((t = Object.prototype.toString.call(n)),
        Error(
          o(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(n).join(", ") + "}"
              : t
          )
        ));
  }
  function ip(t) {
    var n = t._init;
    return n(t._payload);
  }
  function ap(t) {
    function n(D, O) {
      if (t) {
        var V = D.deletions;
        V === null ? ((D.deletions = [O]), (D.flags |= 16)) : V.push(O);
      }
    }
    function a(D, O) {
      if (!t) return null;
      for (; O !== null; ) n(D, O), (O = O.sibling);
      return null;
    }
    function r(D) {
      for (var O = new Map(); D !== null; )
        D.key !== null ? O.set(D.key, D) : O.set(D.index, D), (D = D.sibling);
      return O;
    }
    function l(D, O) {
      return (D = Sn(D, O)), (D.index = 0), (D.sibling = null), D;
    }
    function c(D, O, V) {
      return (
        (D.index = V),
        t
          ? ((V = D.alternate),
            V !== null
              ? ((V = V.index), V < O ? ((D.flags |= 67108866), O) : V)
              : ((D.flags |= 67108866), O))
          : ((D.flags |= 1048576), O)
      );
    }
    function g(D) {
      return t && D.alternate === null && (D.flags |= 67108866), D;
    }
    function x(D, O, V, Y) {
      return O === null || O.tag !== 6
        ? ((O = uu(V, D.mode, Y)), (O.return = D), O)
        : ((O = l(O, V)), (O.return = D), O);
    }
    function A(D, O, V, Y) {
      var et = V.type;
      return et === T
        ? q(D, O, V.props.children, Y, V.key)
        : O !== null &&
          (O.elementType === et ||
            (typeof et == "object" &&
              et !== null &&
              et.$$typeof === H &&
              ip(et) === O.type))
        ? ((O = l(O, V.props)), Cs(O, V), (O.return = D), O)
        : ((O = Pr(V.type, V.key, V.props, null, D.mode, Y)),
          Cs(O, V),
          (O.return = D),
          O);
    }
    function L(D, O, V, Y) {
      return O === null ||
        O.tag !== 4 ||
        O.stateNode.containerInfo !== V.containerInfo ||
        O.stateNode.implementation !== V.implementation
        ? ((O = cu(V, D.mode, Y)), (O.return = D), O)
        : ((O = l(O, V.children || [])), (O.return = D), O);
    }
    function q(D, O, V, Y, et) {
      return O === null || O.tag !== 7
        ? ((O = Ci(V, D.mode, Y, et)), (O.return = D), O)
        : ((O = l(O, V)), (O.return = D), O);
    }
    function X(D, O, V) {
      if (
        (typeof O == "string" && O !== "") ||
        typeof O == "number" ||
        typeof O == "bigint"
      )
        return (O = uu("" + O, D.mode, V)), (O.return = D), O;
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case b:
            return (
              (V = Pr(O.type, O.key, O.props, null, D.mode, V)),
              Cs(V, O),
              (V.return = D),
              V
            );
          case w:
            return (O = cu(O, D.mode, V)), (O.return = D), O;
          case H:
            var Y = O._init;
            return (O = Y(O._payload)), X(D, O, V);
        }
        if (ct(O) || ht(O))
          return (O = Ci(O, D.mode, V, null)), (O.return = D), O;
        if (typeof O.then == "function") return X(D, to(O), V);
        if (O.$$typeof === j) return X(D, Hr(D, O), V);
        eo(D, O);
      }
      return null;
    }
    function P(D, O, V, Y) {
      var et = O !== null ? O.key : null;
      if (
        (typeof V == "string" && V !== "") ||
        typeof V == "number" ||
        typeof V == "bigint"
      )
        return et !== null ? null : x(D, O, "" + V, Y);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case b:
            return V.key === et ? A(D, O, V, Y) : null;
          case w:
            return V.key === et ? L(D, O, V, Y) : null;
          case H:
            return (et = V._init), (V = et(V._payload)), P(D, O, V, Y);
        }
        if (ct(V) || ht(V)) return et !== null ? null : q(D, O, V, Y, null);
        if (typeof V.then == "function") return P(D, O, to(V), Y);
        if (V.$$typeof === j) return P(D, O, Hr(D, V), Y);
        eo(D, V);
      }
      return null;
    }
    function k(D, O, V, Y, et) {
      if (
        (typeof Y == "string" && Y !== "") ||
        typeof Y == "number" ||
        typeof Y == "bigint"
      )
        return (D = D.get(V) || null), x(O, D, "" + Y, et);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case b:
            return (
              (D = D.get(Y.key === null ? V : Y.key) || null), A(O, D, Y, et)
            );
          case w:
            return (
              (D = D.get(Y.key === null ? V : Y.key) || null), L(O, D, Y, et)
            );
          case H:
            var bt = Y._init;
            return (Y = bt(Y._payload)), k(D, O, V, Y, et);
        }
        if (ct(Y) || ht(Y)) return (D = D.get(V) || null), q(O, D, Y, et, null);
        if (typeof Y.then == "function") return k(D, O, V, to(Y), et);
        if (Y.$$typeof === j) return k(D, O, V, Hr(O, Y), et);
        eo(O, Y);
      }
      return null;
    }
    function mt(D, O, V, Y) {
      for (
        var et = null, bt = null, ot = O, dt = (O = 0), ne = null;
        ot !== null && dt < V.length;
        dt++
      ) {
        ot.index > dt ? ((ne = ot), (ot = null)) : (ne = ot.sibling);
        var Et = P(D, ot, V[dt], Y);
        if (Et === null) {
          ot === null && (ot = ne);
          break;
        }
        t && ot && Et.alternate === null && n(D, ot),
          (O = c(Et, O, dt)),
          bt === null ? (et = Et) : (bt.sibling = Et),
          (bt = Et),
          (ot = ne);
      }
      if (dt === V.length) return a(D, ot), At && Oi(D, dt), et;
      if (ot === null) {
        for (; dt < V.length; dt++)
          (ot = X(D, V[dt], Y)),
            ot !== null &&
              ((O = c(ot, O, dt)),
              bt === null ? (et = ot) : (bt.sibling = ot),
              (bt = ot));
        return At && Oi(D, dt), et;
      }
      for (ot = r(ot); dt < V.length; dt++)
        (ne = k(ot, D, dt, V[dt], Y)),
          ne !== null &&
            (t &&
              ne.alternate !== null &&
              ot.delete(ne.key === null ? dt : ne.key),
            (O = c(ne, O, dt)),
            bt === null ? (et = ne) : (bt.sibling = ne),
            (bt = ne));
      return (
        t &&
          ot.forEach(function (ci) {
            return n(D, ci);
          }),
        At && Oi(D, dt),
        et
      );
    }
    function lt(D, O, V, Y) {
      if (V == null) throw Error(o(151));
      for (
        var et = null,
          bt = null,
          ot = O,
          dt = (O = 0),
          ne = null,
          Et = V.next();
        ot !== null && !Et.done;
        dt++, Et = V.next()
      ) {
        ot.index > dt ? ((ne = ot), (ot = null)) : (ne = ot.sibling);
        var ci = P(D, ot, Et.value, Y);
        if (ci === null) {
          ot === null && (ot = ne);
          break;
        }
        t && ot && ci.alternate === null && n(D, ot),
          (O = c(ci, O, dt)),
          bt === null ? (et = ci) : (bt.sibling = ci),
          (bt = ci),
          (ot = ne);
      }
      if (Et.done) return a(D, ot), At && Oi(D, dt), et;
      if (ot === null) {
        for (; !Et.done; dt++, Et = V.next())
          (Et = X(D, Et.value, Y)),
            Et !== null &&
              ((O = c(Et, O, dt)),
              bt === null ? (et = Et) : (bt.sibling = Et),
              (bt = Et));
        return At && Oi(D, dt), et;
      }
      for (ot = r(ot); !Et.done; dt++, Et = V.next())
        (Et = k(ot, D, dt, Et.value, Y)),
          Et !== null &&
            (t &&
              Et.alternate !== null &&
              ot.delete(Et.key === null ? dt : Et.key),
            (O = c(Et, O, dt)),
            bt === null ? (et = Et) : (bt.sibling = Et),
            (bt = Et));
      return (
        t &&
          ot.forEach(function (hT) {
            return n(D, hT);
          }),
        At && Oi(D, dt),
        et
      );
    }
    function jt(D, O, V, Y) {
      if (
        (typeof V == "object" &&
          V !== null &&
          V.type === T &&
          V.key === null &&
          (V = V.props.children),
        typeof V == "object" && V !== null)
      ) {
        switch (V.$$typeof) {
          case b:
            t: {
              for (var et = V.key; O !== null; ) {
                if (O.key === et) {
                  if (((et = V.type), et === T)) {
                    if (O.tag === 7) {
                      a(D, O.sibling),
                        (Y = l(O, V.props.children)),
                        (Y.return = D),
                        (D = Y);
                      break t;
                    }
                  } else if (
                    O.elementType === et ||
                    (typeof et == "object" &&
                      et !== null &&
                      et.$$typeof === H &&
                      ip(et) === O.type)
                  ) {
                    a(D, O.sibling),
                      (Y = l(O, V.props)),
                      Cs(Y, V),
                      (Y.return = D),
                      (D = Y);
                    break t;
                  }
                  a(D, O);
                  break;
                } else n(D, O);
                O = O.sibling;
              }
              V.type === T
                ? ((Y = Ci(V.props.children, D.mode, Y, V.key)),
                  (Y.return = D),
                  (D = Y))
                : ((Y = Pr(V.type, V.key, V.props, null, D.mode, Y)),
                  Cs(Y, V),
                  (Y.return = D),
                  (D = Y));
            }
            return g(D);
          case w:
            t: {
              for (et = V.key; O !== null; ) {
                if (O.key === et)
                  if (
                    O.tag === 4 &&
                    O.stateNode.containerInfo === V.containerInfo &&
                    O.stateNode.implementation === V.implementation
                  ) {
                    a(D, O.sibling),
                      (Y = l(O, V.children || [])),
                      (Y.return = D),
                      (D = Y);
                    break t;
                  } else {
                    a(D, O);
                    break;
                  }
                else n(D, O);
                O = O.sibling;
              }
              (Y = cu(V, D.mode, Y)), (Y.return = D), (D = Y);
            }
            return g(D);
          case H:
            return (et = V._init), (V = et(V._payload)), jt(D, O, V, Y);
        }
        if (ct(V)) return mt(D, O, V, Y);
        if (ht(V)) {
          if (((et = ht(V)), typeof et != "function")) throw Error(o(150));
          return (V = et.call(V)), lt(D, O, V, Y);
        }
        if (typeof V.then == "function") return jt(D, O, to(V), Y);
        if (V.$$typeof === j) return jt(D, O, Hr(D, V), Y);
        eo(D, V);
      }
      return (typeof V == "string" && V !== "") ||
        typeof V == "number" ||
        typeof V == "bigint"
        ? ((V = "" + V),
          O !== null && O.tag === 6
            ? (a(D, O.sibling), (Y = l(O, V)), (Y.return = D), (D = Y))
            : (a(D, O), (Y = uu(V, D.mode, Y)), (Y.return = D), (D = Y)),
          g(D))
        : a(D, O);
    }
    return function (D, O, V, Y) {
      try {
        Rs = 0;
        var et = jt(D, O, V, Y);
        return (ba = null), et;
      } catch (ot) {
        if (ot === gs || ot === Gr) throw ot;
        var bt = Ce(29, ot, null, D.mode);
        return (bt.lanes = Y), (bt.return = D), bt;
      }
    };
  }
  var xa = ap(!0),
    sp = ap(!1),
    qe = G(null),
    un = null;
  function Zn(t) {
    var n = t.alternate;
    I(Zt, Zt.current & 1),
      I(qe, t),
      un === null &&
        (n === null || pa.current !== null || n.memoizedState !== null) &&
        (un = t);
  }
  function rp(t) {
    if (t.tag === 22) {
      if ((I(Zt, Zt.current), I(qe, t), un === null)) {
        var n = t.alternate;
        n !== null && n.memoizedState !== null && (un = t);
      }
    } else In();
  }
  function In() {
    I(Zt, Zt.current), I(qe, qe.current);
  }
  function Cn(t) {
    W(qe), un === t && (un = null), W(Zt);
  }
  var Zt = G(0);
  function no(t) {
    for (var n = t; n !== null; ) {
      if (n.tag === 13) {
        var a = n.memoizedState;
        if (
          a !== null &&
          ((a = a.dehydrated), a === null || a.data === "$?" || jc(a))
        )
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        (n.child.return = n), (n = n.child);
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return null;
        n = n.return;
      }
      (n.sibling.return = n.return), (n = n.sibling);
    }
    return null;
  }
  function Gu(t, n, a, r) {
    (n = t.memoizedState),
      (a = a(r, n)),
      (a = a == null ? n : y({}, n, a)),
      (t.memoizedState = a),
      t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var Yu = {
    enqueueSetState: function (t, n, a) {
      t = t._reactInternals;
      var r = Ne(),
        l = Xn(r);
      (l.payload = n),
        a != null && (l.callback = a),
        (n = Kn(t, l, r)),
        n !== null && (je(n, t, r), bs(n, t, r));
    },
    enqueueReplaceState: function (t, n, a) {
      t = t._reactInternals;
      var r = Ne(),
        l = Xn(r);
      (l.tag = 1),
        (l.payload = n),
        a != null && (l.callback = a),
        (n = Kn(t, l, r)),
        n !== null && (je(n, t, r), bs(n, t, r));
    },
    enqueueForceUpdate: function (t, n) {
      t = t._reactInternals;
      var a = Ne(),
        r = Xn(a);
      (r.tag = 2),
        n != null && (r.callback = n),
        (n = Kn(t, r, a)),
        n !== null && (je(n, t, a), bs(n, t, a));
    },
  };
  function op(t, n, a, r, l, c, g) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(r, c, g)
        : n.prototype && n.prototype.isPureReactComponent
        ? !us(a, r) || !us(l, c)
        : !0
    );
  }
  function lp(t, n, a, r) {
    (t = n.state),
      typeof n.componentWillReceiveProps == "function" &&
        n.componentWillReceiveProps(a, r),
      typeof n.UNSAFE_componentWillReceiveProps == "function" &&
        n.UNSAFE_componentWillReceiveProps(a, r),
      n.state !== t && Yu.enqueueReplaceState(n, n.state, null);
  }
  function Li(t, n) {
    var a = n;
    if ("ref" in n) {
      a = {};
      for (var r in n) r !== "ref" && (a[r] = n[r]);
    }
    if ((t = t.defaultProps)) {
      a === n && (a = y({}, a));
      for (var l in t) a[l] === void 0 && (a[l] = t[l]);
    }
    return a;
  }
  var io =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var n = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == "object" &&
                t !== null &&
                typeof t.message == "string"
                  ? String(t.message)
                  : String(t),
              error: t,
            });
            if (!window.dispatchEvent(n)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", t);
            return;
          }
          console.error(t);
        };
  function up(t) {
    io(t);
  }
  function cp(t) {
    console.error(t);
  }
  function fp(t) {
    io(t);
  }
  function ao(t, n) {
    try {
      var a = t.onUncaughtError;
      a(n.value, { componentStack: n.stack });
    } catch (r) {
      setTimeout(function () {
        throw r;
      });
    }
  }
  function dp(t, n, a) {
    try {
      var r = t.onCaughtError;
      r(a.value, {
        componentStack: a.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null,
      });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function Fu(t, n, a) {
    return (
      (a = Xn(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        ao(t, n);
      }),
      a
    );
  }
  function hp(t) {
    return (t = Xn(t)), (t.tag = 3), t;
  }
  function mp(t, n, a, r) {
    var l = a.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var c = r.value;
      (t.payload = function () {
        return l(c);
      }),
        (t.callback = function () {
          dp(n, a, r);
        });
    }
    var g = a.stateNode;
    g !== null &&
      typeof g.componentDidCatch == "function" &&
      (t.callback = function () {
        dp(n, a, r),
          typeof l != "function" &&
            (ni === null ? (ni = new Set([this])) : ni.add(this));
        var x = r.stack;
        this.componentDidCatch(r.value, {
          componentStack: x !== null ? x : "",
        });
      });
  }
  function hw(t, n, a, r, l) {
    if (
      ((a.flags |= 32768),
      r !== null && typeof r == "object" && typeof r.then == "function")
    ) {
      if (
        ((n = a.alternate),
        n !== null && ms(n, a, l, !0),
        (a = qe.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 13:
            return (
              un === null ? pc() : a.alternate === null && Ht === 0 && (Ht = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = l),
              r === xu
                ? (a.flags |= 16384)
                : ((n = a.updateQueue),
                  n === null ? (a.updateQueue = new Set([r])) : n.add(r),
                  gc(t, r, l)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              r === xu
                ? (a.flags |= 16384)
                : ((n = a.updateQueue),
                  n === null
                    ? ((n = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([r]),
                      }),
                      (a.updateQueue = n))
                    : ((a = n.retryQueue),
                      a === null ? (n.retryQueue = new Set([r])) : a.add(r)),
                  gc(t, r, l)),
              !1
            );
        }
        throw Error(o(435, a.tag));
      }
      return gc(t, r, l), pc(), !1;
    }
    if (At)
      return (
        (n = qe.current),
        n !== null
          ? ((n.flags & 65536) === 0 && (n.flags |= 256),
            (n.flags |= 65536),
            (n.lanes = l),
            r !== hu && ((t = Error(o(422), { cause: r })), hs(ke(t, a))))
          : (r !== hu && ((n = Error(o(423), { cause: r })), hs(ke(n, a))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (l &= -l),
            (t.lanes |= l),
            (r = ke(r, a)),
            (l = Fu(t.stateNode, r, l)),
            Tu(t, l),
            Ht !== 4 && (Ht = 2)),
        !1
      );
    var c = Error(o(520), { cause: r });
    if (
      ((c = ke(c, a)),
      Vs === null ? (Vs = [c]) : Vs.push(c),
      Ht !== 4 && (Ht = 2),
      n === null)
    )
      return !0;
    (r = ke(r, a)), (a = n);
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (t = l & -l),
            (a.lanes |= t),
            (t = Fu(a.stateNode, r, t)),
            Tu(a, t),
            !1
          );
        case 1:
          if (
            ((n = a.type),
            (c = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof n.getDerivedStateFromError == "function" ||
                (c !== null &&
                  typeof c.componentDidCatch == "function" &&
                  (ni === null || !ni.has(c)))))
          )
            return (
              (a.flags |= 65536),
              (l &= -l),
              (a.lanes |= l),
              (l = hp(l)),
              mp(l, t, a, r),
              Tu(a, l),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var pp = Error(o(461)),
    te = !1;
  function ie(t, n, a, r) {
    n.child = t === null ? sp(n, null, a, r) : xa(n, t.child, a, r);
  }
  function yp(t, n, a, r, l) {
    a = a.render;
    var c = n.ref;
    if ("ref" in r) {
      var g = {};
      for (var x in r) x !== "ref" && (g[x] = r[x]);
    } else g = r;
    return (
      _i(n),
      (r = Mu(t, n, a, g, c, l)),
      (x = Ou()),
      t !== null && !te
        ? (Du(t, n, l), Mn(t, n, l))
        : (At && x && fu(n), (n.flags |= 1), ie(t, n, r, l), n.child)
    );
  }
  function gp(t, n, a, r, l) {
    if (t === null) {
      var c = a.type;
      return typeof c == "function" &&
        !lu(c) &&
        c.defaultProps === void 0 &&
        a.compare === null
        ? ((n.tag = 15), (n.type = c), vp(t, n, c, r, l))
        : ((t = Pr(a.type, null, r, n, n.mode, l)),
          (t.ref = n.ref),
          (t.return = n),
          (n.child = t));
    }
    if (((c = t.child), !$u(t, l))) {
      var g = c.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : us), a(g, r) && t.ref === n.ref)
      )
        return Mn(t, n, l);
    }
    return (
      (n.flags |= 1),
      (t = Sn(c, r)),
      (t.ref = n.ref),
      (t.return = n),
      (n.child = t)
    );
  }
  function vp(t, n, a, r, l) {
    if (t !== null) {
      var c = t.memoizedProps;
      if (us(c, r) && t.ref === n.ref)
        if (((te = !1), (n.pendingProps = r = c), $u(t, l)))
          (t.flags & 131072) !== 0 && (te = !0);
        else return (n.lanes = t.lanes), Mn(t, n, l);
    }
    return Xu(t, n, a, r, l);
  }
  function bp(t, n, a) {
    var r = n.pendingProps,
      l = r.children,
      c = t !== null ? t.memoizedState : null;
    if (r.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (((r = c !== null ? c.baseLanes | a : a), t !== null)) {
          for (l = n.child = t.child, c = 0; l !== null; )
            (c = c | l.lanes | l.childLanes), (l = l.sibling);
          n.childLanes = c & ~r;
        } else (n.childLanes = 0), (n.child = null);
        return xp(t, n, r, a);
      }
      if ((a & 536870912) !== 0)
        (n.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && qr(n, c !== null ? c.cachePool : null),
          c !== null ? vm(n, c) : Au(),
          rp(n);
      else
        return (
          (n.lanes = n.childLanes = 536870912),
          xp(t, n, c !== null ? c.baseLanes | a : a, a)
        );
    } else
      c !== null
        ? (qr(n, c.cachePool), vm(n, c), In(), (n.memoizedState = null))
        : (t !== null && qr(n, null), Au(), In());
    return ie(t, n, l, a), n.child;
  }
  function xp(t, n, a, r) {
    var l = bu();
    return (
      (l = l === null ? null : { parent: Qt._currentValue, pool: l }),
      (n.memoizedState = { baseLanes: a, cachePool: l }),
      t !== null && qr(n, null),
      Au(),
      rp(n),
      t !== null && ms(t, n, r, !0),
      null
    );
  }
  function so(t, n) {
    var a = n.ref;
    if (a === null) t !== null && t.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(o(284));
      (t === null || t.ref !== a) && (n.flags |= 4194816);
    }
  }
  function Xu(t, n, a, r, l) {
    return (
      _i(n),
      (a = Mu(t, n, a, r, void 0, l)),
      (r = Ou()),
      t !== null && !te
        ? (Du(t, n, l), Mn(t, n, l))
        : (At && r && fu(n), (n.flags |= 1), ie(t, n, a, l), n.child)
    );
  }
  function Sp(t, n, a, r, l, c) {
    return (
      _i(n),
      (n.updateQueue = null),
      (a = xm(n, r, a, l)),
      bm(t),
      (r = Ou()),
      t !== null && !te
        ? (Du(t, n, c), Mn(t, n, c))
        : (At && r && fu(n), (n.flags |= 1), ie(t, n, a, c), n.child)
    );
  }
  function wp(t, n, a, r, l) {
    if ((_i(n), n.stateNode === null)) {
      var c = ca,
        g = a.contextType;
      typeof g == "object" && g !== null && (c = le(g)),
        (c = new a(r, c)),
        (n.memoizedState =
          c.state !== null && c.state !== void 0 ? c.state : null),
        (c.updater = Yu),
        (n.stateNode = c),
        (c._reactInternals = n),
        (c = n.stateNode),
        (c.props = r),
        (c.state = n.memoizedState),
        (c.refs = {}),
        Su(n),
        (g = a.contextType),
        (c.context = typeof g == "object" && g !== null ? le(g) : ca),
        (c.state = n.memoizedState),
        (g = a.getDerivedStateFromProps),
        typeof g == "function" && (Gu(n, a, g, r), (c.state = n.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof c.getSnapshotBeforeUpdate == "function" ||
          (typeof c.UNSAFE_componentWillMount != "function" &&
            typeof c.componentWillMount != "function") ||
          ((g = c.state),
          typeof c.componentWillMount == "function" && c.componentWillMount(),
          typeof c.UNSAFE_componentWillMount == "function" &&
            c.UNSAFE_componentWillMount(),
          g !== c.state && Yu.enqueueReplaceState(c, c.state, null),
          Ss(n, r, c, l),
          xs(),
          (c.state = n.memoizedState)),
        typeof c.componentDidMount == "function" && (n.flags |= 4194308),
        (r = !0);
    } else if (t === null) {
      c = n.stateNode;
      var x = n.memoizedProps,
        A = Li(a, x);
      c.props = A;
      var L = c.context,
        q = a.contextType;
      (g = ca), typeof q == "object" && q !== null && (g = le(q));
      var X = a.getDerivedStateFromProps;
      (q =
        typeof X == "function" ||
        typeof c.getSnapshotBeforeUpdate == "function"),
        (x = n.pendingProps !== x),
        q ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((x || L !== g) && lp(n, c, r, g)),
        (Fn = !1);
      var P = n.memoizedState;
      (c.state = P),
        Ss(n, r, c, l),
        xs(),
        (L = n.memoizedState),
        x || P !== L || Fn
          ? (typeof X == "function" && (Gu(n, a, X, r), (L = n.memoizedState)),
            (A = Fn || op(n, a, A, r, P, L, g))
              ? (q ||
                  (typeof c.UNSAFE_componentWillMount != "function" &&
                    typeof c.componentWillMount != "function") ||
                  (typeof c.componentWillMount == "function" &&
                    c.componentWillMount(),
                  typeof c.UNSAFE_componentWillMount == "function" &&
                    c.UNSAFE_componentWillMount()),
                typeof c.componentDidMount == "function" &&
                  (n.flags |= 4194308))
              : (typeof c.componentDidMount == "function" &&
                  (n.flags |= 4194308),
                (n.memoizedProps = r),
                (n.memoizedState = L)),
            (c.props = r),
            (c.state = L),
            (c.context = g),
            (r = A))
          : (typeof c.componentDidMount == "function" && (n.flags |= 4194308),
            (r = !1));
    } else {
      (c = n.stateNode),
        wu(t, n),
        (g = n.memoizedProps),
        (q = Li(a, g)),
        (c.props = q),
        (X = n.pendingProps),
        (P = c.context),
        (L = a.contextType),
        (A = ca),
        typeof L == "object" && L !== null && (A = le(L)),
        (x = a.getDerivedStateFromProps),
        (L =
          typeof x == "function" ||
          typeof c.getSnapshotBeforeUpdate == "function") ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((g !== X || P !== A) && lp(n, c, r, A)),
        (Fn = !1),
        (P = n.memoizedState),
        (c.state = P),
        Ss(n, r, c, l),
        xs();
      var k = n.memoizedState;
      g !== X ||
      P !== k ||
      Fn ||
      (t !== null && t.dependencies !== null && Br(t.dependencies))
        ? (typeof x == "function" && (Gu(n, a, x, r), (k = n.memoizedState)),
          (q =
            Fn ||
            op(n, a, q, r, P, k, A) ||
            (t !== null && t.dependencies !== null && Br(t.dependencies)))
            ? (L ||
                (typeof c.UNSAFE_componentWillUpdate != "function" &&
                  typeof c.componentWillUpdate != "function") ||
                (typeof c.componentWillUpdate == "function" &&
                  c.componentWillUpdate(r, k, A),
                typeof c.UNSAFE_componentWillUpdate == "function" &&
                  c.UNSAFE_componentWillUpdate(r, k, A)),
              typeof c.componentDidUpdate == "function" && (n.flags |= 4),
              typeof c.getSnapshotBeforeUpdate == "function" &&
                (n.flags |= 1024))
            : (typeof c.componentDidUpdate != "function" ||
                (g === t.memoizedProps && P === t.memoizedState) ||
                (n.flags |= 4),
              typeof c.getSnapshotBeforeUpdate != "function" ||
                (g === t.memoizedProps && P === t.memoizedState) ||
                (n.flags |= 1024),
              (n.memoizedProps = r),
              (n.memoizedState = k)),
          (c.props = r),
          (c.state = k),
          (c.context = A),
          (r = q))
        : (typeof c.componentDidUpdate != "function" ||
            (g === t.memoizedProps && P === t.memoizedState) ||
            (n.flags |= 4),
          typeof c.getSnapshotBeforeUpdate != "function" ||
            (g === t.memoizedProps && P === t.memoizedState) ||
            (n.flags |= 1024),
          (r = !1));
    }
    return (
      (c = r),
      so(t, n),
      (r = (n.flags & 128) !== 0),
      c || r
        ? ((c = n.stateNode),
          (a =
            r && typeof a.getDerivedStateFromError != "function"
              ? null
              : c.render()),
          (n.flags |= 1),
          t !== null && r
            ? ((n.child = xa(n, t.child, null, l)),
              (n.child = xa(n, null, a, l)))
            : ie(t, n, a, l),
          (n.memoizedState = c.state),
          (t = n.child))
        : (t = Mn(t, n, l)),
      t
    );
  }
  function Tp(t, n, a, r) {
    return ds(), (n.flags |= 256), ie(t, n, a, r), n.child;
  }
  var Ku = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Qu(t) {
    return { baseLanes: t, cachePool: cm() };
  }
  function Zu(t, n, a) {
    return (t = t !== null ? t.childLanes & ~a : 0), n && (t |= Ge), t;
  }
  function Ep(t, n, a) {
    var r = n.pendingProps,
      l = !1,
      c = (n.flags & 128) !== 0,
      g;
    if (
      ((g = c) ||
        (g =
          t !== null && t.memoizedState === null ? !1 : (Zt.current & 2) !== 0),
      g && ((l = !0), (n.flags &= -129)),
      (g = (n.flags & 32) !== 0),
      (n.flags &= -33),
      t === null)
    ) {
      if (At) {
        if ((l ? Zn(n) : In(), At)) {
          var x = Bt,
            A;
          if ((A = x)) {
            t: {
              for (A = x, x = ln; A.nodeType !== 8; ) {
                if (!x) {
                  x = null;
                  break t;
                }
                if (((A = Ie(A.nextSibling)), A === null)) {
                  x = null;
                  break t;
                }
              }
              x = A;
            }
            x !== null
              ? ((n.memoizedState = {
                  dehydrated: x,
                  treeContext: Mi !== null ? { id: wn, overflow: Tn } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (A = Ce(18, null, null, 0)),
                (A.stateNode = x),
                (A.return = n),
                (n.child = A),
                (fe = n),
                (Bt = null),
                (A = !0))
              : (A = !1);
          }
          A || Ni(n);
        }
        if (
          ((x = n.memoizedState),
          x !== null && ((x = x.dehydrated), x !== null))
        )
          return jc(x) ? (n.lanes = 32) : (n.lanes = 536870912), null;
        Cn(n);
      }
      return (
        (x = r.children),
        (r = r.fallback),
        l
          ? (In(),
            (l = n.mode),
            (x = ro({ mode: "hidden", children: x }, l)),
            (r = Ci(r, l, a, null)),
            (x.return = n),
            (r.return = n),
            (x.sibling = r),
            (n.child = x),
            (l = n.child),
            (l.memoizedState = Qu(a)),
            (l.childLanes = Zu(t, g, a)),
            (n.memoizedState = Ku),
            r)
          : (Zn(n), Iu(n, x))
      );
    }
    if (
      ((A = t.memoizedState), A !== null && ((x = A.dehydrated), x !== null))
    ) {
      if (c)
        n.flags & 256
          ? (Zn(n), (n.flags &= -257), (n = Wu(t, n, a)))
          : n.memoizedState !== null
          ? (In(), (n.child = t.child), (n.flags |= 128), (n = null))
          : (In(),
            (l = r.fallback),
            (x = n.mode),
            (r = ro({ mode: "visible", children: r.children }, x)),
            (l = Ci(l, x, a, null)),
            (l.flags |= 2),
            (r.return = n),
            (l.return = n),
            (r.sibling = l),
            (n.child = r),
            xa(n, t.child, null, a),
            (r = n.child),
            (r.memoizedState = Qu(a)),
            (r.childLanes = Zu(t, g, a)),
            (n.memoizedState = Ku),
            (n = l));
      else if ((Zn(n), jc(x))) {
        if (((g = x.nextSibling && x.nextSibling.dataset), g)) var L = g.dgst;
        (g = L),
          (r = Error(o(419))),
          (r.stack = ""),
          (r.digest = g),
          hs({ value: r, source: null, stack: null }),
          (n = Wu(t, n, a));
      } else if (
        (te || ms(t, n, a, !1), (g = (a & t.childLanes) !== 0), te || g)
      ) {
        if (
          ((g = Vt),
          g !== null &&
            ((r = a & -a),
            (r = (r & 42) !== 0 ? 1 : _l(r)),
            (r = (r & (g.suspendedLanes | a)) !== 0 ? 0 : r),
            r !== 0 && r !== A.retryLane))
        )
          throw ((A.retryLane = r), ua(t, r), je(g, t, r), pp);
        x.data === "$?" || pc(), (n = Wu(t, n, a));
      } else
        x.data === "$?"
          ? ((n.flags |= 192), (n.child = t.child), (n = null))
          : ((t = A.treeContext),
            (Bt = Ie(x.nextSibling)),
            (fe = n),
            (At = !0),
            (Di = null),
            (ln = !1),
            t !== null &&
              ((Be[He++] = wn),
              (Be[He++] = Tn),
              (Be[He++] = Mi),
              (wn = t.id),
              (Tn = t.overflow),
              (Mi = n)),
            (n = Iu(n, r.children)),
            (n.flags |= 4096));
      return n;
    }
    return l
      ? (In(),
        (l = r.fallback),
        (x = n.mode),
        (A = t.child),
        (L = A.sibling),
        (r = Sn(A, { mode: "hidden", children: r.children })),
        (r.subtreeFlags = A.subtreeFlags & 65011712),
        L !== null ? (l = Sn(L, l)) : ((l = Ci(l, x, a, null)), (l.flags |= 2)),
        (l.return = n),
        (r.return = n),
        (r.sibling = l),
        (n.child = r),
        (r = l),
        (l = n.child),
        (x = t.child.memoizedState),
        x === null
          ? (x = Qu(a))
          : ((A = x.cachePool),
            A !== null
              ? ((L = Qt._currentValue),
                (A = A.parent !== L ? { parent: L, pool: L } : A))
              : (A = cm()),
            (x = { baseLanes: x.baseLanes | a, cachePool: A })),
        (l.memoizedState = x),
        (l.childLanes = Zu(t, g, a)),
        (n.memoizedState = Ku),
        r)
      : (Zn(n),
        (a = t.child),
        (t = a.sibling),
        (a = Sn(a, { mode: "visible", children: r.children })),
        (a.return = n),
        (a.sibling = null),
        t !== null &&
          ((g = n.deletions),
          g === null ? ((n.deletions = [t]), (n.flags |= 16)) : g.push(t)),
        (n.child = a),
        (n.memoizedState = null),
        a);
  }
  function Iu(t, n) {
    return (
      (n = ro({ mode: "visible", children: n }, t.mode)),
      (n.return = t),
      (t.child = n)
    );
  }
  function ro(t, n) {
    return (
      (t = Ce(22, t, null, n)),
      (t.lanes = 0),
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      t
    );
  }
  function Wu(t, n, a) {
    return (
      xa(n, t.child, null, a),
      (t = Iu(n, n.pendingProps.children)),
      (t.flags |= 2),
      (n.memoizedState = null),
      t
    );
  }
  function Ap(t, n, a) {
    t.lanes |= n;
    var r = t.alternate;
    r !== null && (r.lanes |= n), pu(t.return, n, a);
  }
  function Ju(t, n, a, r, l) {
    var c = t.memoizedState;
    c === null
      ? (t.memoizedState = {
          isBackwards: n,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: a,
          tailMode: l,
        })
      : ((c.isBackwards = n),
        (c.rendering = null),
        (c.renderingStartTime = 0),
        (c.last = r),
        (c.tail = a),
        (c.tailMode = l));
  }
  function Rp(t, n, a) {
    var r = n.pendingProps,
      l = r.revealOrder,
      c = r.tail;
    if ((ie(t, n, r.children, a), (r = Zt.current), (r & 2) !== 0))
      (r = (r & 1) | 2), (n.flags |= 128);
    else {
      if (t !== null && (t.flags & 128) !== 0)
        t: for (t = n.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && Ap(t, a, n);
          else if (t.tag === 19) Ap(t, a, n);
          else if (t.child !== null) {
            (t.child.return = t), (t = t.child);
            continue;
          }
          if (t === n) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === n) break t;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      r &= 1;
    }
    switch ((I(Zt, r), l)) {
      case "forwards":
        for (a = n.child, l = null; a !== null; )
          (t = a.alternate),
            t !== null && no(t) === null && (l = a),
            (a = a.sibling);
        (a = l),
          a === null
            ? ((l = n.child), (n.child = null))
            : ((l = a.sibling), (a.sibling = null)),
          Ju(n, !1, l, a, c);
        break;
      case "backwards":
        for (a = null, l = n.child, n.child = null; l !== null; ) {
          if (((t = l.alternate), t !== null && no(t) === null)) {
            n.child = l;
            break;
          }
          (t = l.sibling), (l.sibling = a), (a = l), (l = t);
        }
        Ju(n, !0, a, null, c);
        break;
      case "together":
        Ju(n, !1, null, null, void 0);
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function Mn(t, n, a) {
    if (
      (t !== null && (n.dependencies = t.dependencies),
      (ei |= n.lanes),
      (a & n.childLanes) === 0)
    )
      if (t !== null) {
        if ((ms(t, n, a, !1), (a & n.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && n.child !== t.child) throw Error(o(153));
    if (n.child !== null) {
      for (
        t = n.child, a = Sn(t, t.pendingProps), n.child = a, a.return = n;
        t.sibling !== null;

      )
        (t = t.sibling),
          (a = a.sibling = Sn(t, t.pendingProps)),
          (a.return = n);
      a.sibling = null;
    }
    return n.child;
  }
  function $u(t, n) {
    return (t.lanes & n) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Br(t)));
  }
  function mw(t, n, a) {
    switch (n.tag) {
      case 3:
        Rt(n, n.stateNode.containerInfo),
          Yn(n, Qt, t.memoizedState.cache),
          ds();
        break;
      case 27:
      case 5:
        Un(n);
        break;
      case 4:
        Rt(n, n.stateNode.containerInfo);
        break;
      case 10:
        Yn(n, n.type, n.memoizedProps.value);
        break;
      case 13:
        var r = n.memoizedState;
        if (r !== null)
          return r.dehydrated !== null
            ? (Zn(n), (n.flags |= 128), null)
            : (a & n.child.childLanes) !== 0
            ? Ep(t, n, a)
            : (Zn(n), (t = Mn(t, n, a)), t !== null ? t.sibling : null);
        Zn(n);
        break;
      case 19:
        var l = (t.flags & 128) !== 0;
        if (
          ((r = (a & n.childLanes) !== 0),
          r || (ms(t, n, a, !1), (r = (a & n.childLanes) !== 0)),
          l)
        ) {
          if (r) return Rp(t, n, a);
          n.flags |= 128;
        }
        if (
          ((l = n.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          I(Zt, Zt.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return (n.lanes = 0), bp(t, n, a);
      case 24:
        Yn(n, Qt, t.memoizedState.cache);
    }
    return Mn(t, n, a);
  }
  function Cp(t, n, a) {
    if (t !== null)
      if (t.memoizedProps !== n.pendingProps) te = !0;
      else {
        if (!$u(t, a) && (n.flags & 128) === 0) return (te = !1), mw(t, n, a);
        te = (t.flags & 131072) !== 0;
      }
    else (te = !1), At && (n.flags & 1048576) !== 0 && im(n, Ur, n.index);
    switch (((n.lanes = 0), n.tag)) {
      case 16:
        t: {
          t = n.pendingProps;
          var r = n.elementType,
            l = r._init;
          if (((r = l(r._payload)), (n.type = r), typeof r == "function"))
            lu(r)
              ? ((t = Li(r, t)), (n.tag = 1), (n = wp(null, n, r, t, a)))
              : ((n.tag = 0), (n = Xu(null, n, r, t, a)));
          else {
            if (r != null) {
              if (((l = r.$$typeof), l === B)) {
                (n.tag = 11), (n = yp(null, n, r, t, a));
                break t;
              } else if (l === Z) {
                (n.tag = 14), (n = gp(null, n, r, t, a));
                break t;
              }
            }
            throw ((n = J(r) || r), Error(o(306, n, "")));
          }
        }
        return n;
      case 0:
        return Xu(t, n, n.type, n.pendingProps, a);
      case 1:
        return (r = n.type), (l = Li(r, n.pendingProps)), wp(t, n, r, l, a);
      case 3:
        t: {
          if ((Rt(n, n.stateNode.containerInfo), t === null))
            throw Error(o(387));
          r = n.pendingProps;
          var c = n.memoizedState;
          (l = c.element), wu(t, n), Ss(n, r, null, a);
          var g = n.memoizedState;
          if (
            ((r = g.cache),
            Yn(n, Qt, r),
            r !== c.cache && yu(n, [Qt], a, !0),
            xs(),
            (r = g.element),
            c.isDehydrated)
          )
            if (
              ((c = { element: r, isDehydrated: !1, cache: g.cache }),
              (n.updateQueue.baseState = c),
              (n.memoizedState = c),
              n.flags & 256)
            ) {
              n = Tp(t, n, r, a);
              break t;
            } else if (r !== l) {
              (l = ke(Error(o(424)), n)), hs(l), (n = Tp(t, n, r, a));
              break t;
            } else
              for (
                t = n.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Bt = Ie(t.firstChild),
                  fe = n,
                  At = !0,
                  Di = null,
                  ln = !0,
                  a = sp(n, null, r, a),
                  n.child = a;
                a;

              )
                (a.flags = (a.flags & -3) | 4096), (a = a.sibling);
          else {
            if ((ds(), r === l)) {
              n = Mn(t, n, a);
              break t;
            }
            ie(t, n, r, a);
          }
          n = n.child;
        }
        return n;
      case 26:
        return (
          so(t, n),
          t === null
            ? (a = Ny(n.type, null, n.pendingProps, null))
              ? (n.memoizedState = a)
              : At ||
                ((a = n.type),
                (t = n.pendingProps),
                (r = So(st.current).createElement(a)),
                (r[oe] = n),
                (r[ye] = t),
                se(r, a, t),
                $t(r),
                (n.stateNode = r))
            : (n.memoizedState = Ny(
                n.type,
                t.memoizedProps,
                n.pendingProps,
                t.memoizedState
              )),
          null
        );
      case 27:
        return (
          Un(n),
          t === null &&
            At &&
            ((r = n.stateNode = My(n.type, n.pendingProps, st.current)),
            (fe = n),
            (ln = !0),
            (l = Bt),
            si(n.type) ? ((_c = l), (Bt = Ie(r.firstChild))) : (Bt = l)),
          ie(t, n, n.pendingProps.children, a),
          so(t, n),
          t === null && (n.flags |= 4194304),
          n.child
        );
      case 5:
        return (
          t === null &&
            At &&
            ((l = r = Bt) &&
              ((r = qw(r, n.type, n.pendingProps, ln)),
              r !== null
                ? ((n.stateNode = r),
                  (fe = n),
                  (Bt = Ie(r.firstChild)),
                  (ln = !1),
                  (l = !0))
                : (l = !1)),
            l || Ni(n)),
          Un(n),
          (l = n.type),
          (c = n.pendingProps),
          (g = t !== null ? t.memoizedProps : null),
          (r = c.children),
          Oc(l, c) ? (r = null) : g !== null && Oc(l, g) && (n.flags |= 32),
          n.memoizedState !== null &&
            ((l = Mu(t, n, rw, null, null, a)), (Gs._currentValue = l)),
          so(t, n),
          ie(t, n, r, a),
          n.child
        );
      case 6:
        return (
          t === null &&
            At &&
            ((t = a = Bt) &&
              ((a = Gw(a, n.pendingProps, ln)),
              a !== null
                ? ((n.stateNode = a), (fe = n), (Bt = null), (t = !0))
                : (t = !1)),
            t || Ni(n)),
          null
        );
      case 13:
        return Ep(t, n, a);
      case 4:
        return (
          Rt(n, n.stateNode.containerInfo),
          (r = n.pendingProps),
          t === null ? (n.child = xa(n, null, r, a)) : ie(t, n, r, a),
          n.child
        );
      case 11:
        return yp(t, n, n.type, n.pendingProps, a);
      case 7:
        return ie(t, n, n.pendingProps, a), n.child;
      case 8:
        return ie(t, n, n.pendingProps.children, a), n.child;
      case 12:
        return ie(t, n, n.pendingProps.children, a), n.child;
      case 10:
        return (
          (r = n.pendingProps),
          Yn(n, n.type, r.value),
          ie(t, n, r.children, a),
          n.child
        );
      case 9:
        return (
          (l = n.type._context),
          (r = n.pendingProps.children),
          _i(n),
          (l = le(l)),
          (r = r(l)),
          (n.flags |= 1),
          ie(t, n, r, a),
          n.child
        );
      case 14:
        return gp(t, n, n.type, n.pendingProps, a);
      case 15:
        return vp(t, n, n.type, n.pendingProps, a);
      case 19:
        return Rp(t, n, a);
      case 31:
        return (
          (r = n.pendingProps),
          (a = n.mode),
          (r = { mode: r.mode, children: r.children }),
          t === null
            ? ((a = ro(r, a)),
              (a.ref = n.ref),
              (n.child = a),
              (a.return = n),
              (n = a))
            : ((a = Sn(t.child, r)),
              (a.ref = n.ref),
              (n.child = a),
              (a.return = n),
              (n = a)),
          n
        );
      case 22:
        return bp(t, n, a);
      case 24:
        return (
          _i(n),
          (r = le(Qt)),
          t === null
            ? ((l = bu()),
              l === null &&
                ((l = Vt),
                (c = gu()),
                (l.pooledCache = c),
                c.refCount++,
                c !== null && (l.pooledCacheLanes |= a),
                (l = c)),
              (n.memoizedState = { parent: r, cache: l }),
              Su(n),
              Yn(n, Qt, l))
            : ((t.lanes & a) !== 0 && (wu(t, n), Ss(n, null, null, a), xs()),
              (l = t.memoizedState),
              (c = n.memoizedState),
              l.parent !== r
                ? ((l = { parent: r, cache: r }),
                  (n.memoizedState = l),
                  n.lanes === 0 &&
                    (n.memoizedState = n.updateQueue.baseState = l),
                  Yn(n, Qt, r))
                : ((r = c.cache),
                  Yn(n, Qt, r),
                  r !== l.cache && yu(n, [Qt], a, !0))),
          ie(t, n, n.pendingProps.children, a),
          n.child
        );
      case 29:
        throw n.pendingProps;
    }
    throw Error(o(156, n.tag));
  }
  function On(t) {
    t.flags |= 4;
  }
  function Mp(t, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Ly(n))) {
      if (
        ((n = qe.current),
        n !== null &&
          ((Tt & 4194048) === Tt
            ? un !== null
            : ((Tt & 62914560) !== Tt && (Tt & 536870912) === 0) || n !== un))
      )
        throw ((vs = xu), fm);
      t.flags |= 8192;
    }
  }
  function oo(t, n) {
    n !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((n = t.tag !== 22 ? rh() : 536870912), (t.lanes |= n), (Ea |= n));
  }
  function Ms(t, n) {
    if (!At)
      switch (t.tailMode) {
        case "hidden":
          n = t.tail;
          for (var a = null; n !== null; )
            n.alternate !== null && (a = n), (n = n.sibling);
          a === null ? (t.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = t.tail;
          for (var r = null; a !== null; )
            a.alternate !== null && (r = a), (a = a.sibling);
          r === null
            ? n || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function kt(t) {
    var n = t.alternate !== null && t.alternate.child === t.child,
      a = 0,
      r = 0;
    if (n)
      for (var l = t.child; l !== null; )
        (a |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags & 65011712),
          (r |= l.flags & 65011712),
          (l.return = t),
          (l = l.sibling);
    else
      for (l = t.child; l !== null; )
        (a |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags),
          (r |= l.flags),
          (l.return = t),
          (l = l.sibling);
    return (t.subtreeFlags |= r), (t.childLanes = a), n;
  }
  function pw(t, n, a) {
    var r = n.pendingProps;
    switch ((du(n), n.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return kt(n), null;
      case 1:
        return kt(n), null;
      case 3:
        return (
          (a = n.stateNode),
          (r = null),
          t !== null && (r = t.memoizedState.cache),
          n.memoizedState.cache !== r && (n.flags |= 2048),
          An(Qt),
          Ct(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (t === null || t.child === null) &&
            (fs(n)
              ? On(n)
              : t === null ||
                (t.memoizedState.isDehydrated && (n.flags & 256) === 0) ||
                ((n.flags |= 1024), rm())),
          kt(n),
          null
        );
      case 26:
        return (
          (a = n.memoizedState),
          t === null
            ? (On(n),
              a !== null ? (kt(n), Mp(n, a)) : (kt(n), (n.flags &= -16777217)))
            : a
            ? a !== t.memoizedState
              ? (On(n), kt(n), Mp(n, a))
              : (kt(n), (n.flags &= -16777217))
            : (t.memoizedProps !== r && On(n), kt(n), (n.flags &= -16777217)),
          null
        );
      case 27:
        Ke(n), (a = st.current);
        var l = n.type;
        if (t !== null && n.stateNode != null) t.memoizedProps !== r && On(n);
        else {
          if (!r) {
            if (n.stateNode === null) throw Error(o(166));
            return kt(n), null;
          }
          (t = rt.current),
            fs(n) ? am(n) : ((t = My(l, r, a)), (n.stateNode = t), On(n));
        }
        return kt(n), null;
      case 5:
        if ((Ke(n), (a = n.type), t !== null && n.stateNode != null))
          t.memoizedProps !== r && On(n);
        else {
          if (!r) {
            if (n.stateNode === null) throw Error(o(166));
            return kt(n), null;
          }
          if (((t = rt.current), fs(n))) am(n);
          else {
            switch (((l = So(st.current)), t)) {
              case 1:
                t = l.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                t = l.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    t = l.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    t = l.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    (t = l.createElement("div")),
                      (t.innerHTML = "<script></script>"),
                      (t = t.removeChild(t.firstChild));
                    break;
                  case "select":
                    (t =
                      typeof r.is == "string"
                        ? l.createElement("select", { is: r.is })
                        : l.createElement("select")),
                      r.multiple
                        ? (t.multiple = !0)
                        : r.size && (t.size = r.size);
                    break;
                  default:
                    t =
                      typeof r.is == "string"
                        ? l.createElement(a, { is: r.is })
                        : l.createElement(a);
                }
            }
            (t[oe] = n), (t[ye] = r);
            t: for (l = n.child; l !== null; ) {
              if (l.tag === 5 || l.tag === 6) t.appendChild(l.stateNode);
              else if (l.tag !== 4 && l.tag !== 27 && l.child !== null) {
                (l.child.return = l), (l = l.child);
                continue;
              }
              if (l === n) break t;
              for (; l.sibling === null; ) {
                if (l.return === null || l.return === n) break t;
                l = l.return;
              }
              (l.sibling.return = l.return), (l = l.sibling);
            }
            n.stateNode = t;
            t: switch ((se(t, a, r), a)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!r.autoFocus;
                break t;
              case "img":
                t = !0;
                break t;
              default:
                t = !1;
            }
            t && On(n);
          }
        }
        return kt(n), (n.flags &= -16777217), null;
      case 6:
        if (t && n.stateNode != null) t.memoizedProps !== r && On(n);
        else {
          if (typeof r != "string" && n.stateNode === null) throw Error(o(166));
          if (((t = st.current), fs(n))) {
            if (
              ((t = n.stateNode),
              (a = n.memoizedProps),
              (r = null),
              (l = fe),
              l !== null)
            )
              switch (l.tag) {
                case 27:
                case 5:
                  r = l.memoizedProps;
              }
            (t[oe] = n),
              (t = !!(
                t.nodeValue === a ||
                (r !== null && r.suppressHydrationWarning === !0) ||
                Sy(t.nodeValue, a)
              )),
              t || Ni(n);
          } else (t = So(t).createTextNode(r)), (t[oe] = n), (n.stateNode = t);
        }
        return kt(n), null;
      case 13:
        if (
          ((r = n.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((l = fs(n)), r !== null && r.dehydrated !== null)) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (
                ((l = n.memoizedState),
                (l = l !== null ? l.dehydrated : null),
                !l)
              )
                throw Error(o(317));
              l[oe] = n;
            } else
              ds(),
                (n.flags & 128) === 0 && (n.memoizedState = null),
                (n.flags |= 4);
            kt(n), (l = !1);
          } else
            (l = rm()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (l = !0);
          if (!l) return n.flags & 256 ? (Cn(n), n) : (Cn(n), null);
        }
        if ((Cn(n), (n.flags & 128) !== 0)) return (n.lanes = a), n;
        if (
          ((a = r !== null), (t = t !== null && t.memoizedState !== null), a)
        ) {
          (r = n.child),
            (l = null),
            r.alternate !== null &&
              r.alternate.memoizedState !== null &&
              r.alternate.memoizedState.cachePool !== null &&
              (l = r.alternate.memoizedState.cachePool.pool);
          var c = null;
          r.memoizedState !== null &&
            r.memoizedState.cachePool !== null &&
            (c = r.memoizedState.cachePool.pool),
            c !== l && (r.flags |= 2048);
        }
        return (
          a !== t && a && (n.child.flags |= 8192),
          oo(n, n.updateQueue),
          kt(n),
          null
        );
      case 4:
        return Ct(), t === null && Ec(n.stateNode.containerInfo), kt(n), null;
      case 10:
        return An(n.type), kt(n), null;
      case 19:
        if ((W(Zt), (l = n.memoizedState), l === null)) return kt(n), null;
        if (((r = (n.flags & 128) !== 0), (c = l.rendering), c === null))
          if (r) Ms(l, !1);
          else {
            if (Ht !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = n.child; t !== null; ) {
                if (((c = no(t)), c !== null)) {
                  for (
                    n.flags |= 128,
                      Ms(l, !1),
                      t = c.updateQueue,
                      n.updateQueue = t,
                      oo(n, t),
                      n.subtreeFlags = 0,
                      t = a,
                      a = n.child;
                    a !== null;

                  )
                    nm(a, t), (a = a.sibling);
                  return I(Zt, (Zt.current & 1) | 2), n.child;
                }
                t = t.sibling;
              }
            l.tail !== null &&
              on() > co &&
              ((n.flags |= 128), (r = !0), Ms(l, !1), (n.lanes = 4194304));
          }
        else {
          if (!r)
            if (((t = no(c)), t !== null)) {
              if (
                ((n.flags |= 128),
                (r = !0),
                (t = t.updateQueue),
                (n.updateQueue = t),
                oo(n, t),
                Ms(l, !0),
                l.tail === null &&
                  l.tailMode === "hidden" &&
                  !c.alternate &&
                  !At)
              )
                return kt(n), null;
            } else
              2 * on() - l.renderingStartTime > co &&
                a !== 536870912 &&
                ((n.flags |= 128), (r = !0), Ms(l, !1), (n.lanes = 4194304));
          l.isBackwards
            ? ((c.sibling = n.child), (n.child = c))
            : ((t = l.last),
              t !== null ? (t.sibling = c) : (n.child = c),
              (l.last = c));
        }
        return l.tail !== null
          ? ((n = l.tail),
            (l.rendering = n),
            (l.tail = n.sibling),
            (l.renderingStartTime = on()),
            (n.sibling = null),
            (t = Zt.current),
            I(Zt, r ? (t & 1) | 2 : t & 1),
            n)
          : (kt(n), null);
      case 22:
      case 23:
        return (
          Cn(n),
          Ru(),
          (r = n.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== r && (n.flags |= 8192)
            : r && (n.flags |= 8192),
          r
            ? (a & 536870912) !== 0 &&
              (n.flags & 128) === 0 &&
              (kt(n), n.subtreeFlags & 6 && (n.flags |= 8192))
            : kt(n),
          (a = n.updateQueue),
          a !== null && oo(n, a.retryQueue),
          (a = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          (r = null),
          n.memoizedState !== null &&
            n.memoizedState.cachePool !== null &&
            (r = n.memoizedState.cachePool.pool),
          r !== a && (n.flags |= 2048),
          t !== null && W(Vi),
          null
        );
      case 24:
        return (
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          n.memoizedState.cache !== a && (n.flags |= 2048),
          An(Qt),
          kt(n),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, n.tag));
  }
  function yw(t, n) {
    switch ((du(n), n.tag)) {
      case 1:
        return (
          (t = n.flags), t & 65536 ? ((n.flags = (t & -65537) | 128), n) : null
        );
      case 3:
        return (
          An(Qt),
          Ct(),
          (t = n.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((n.flags = (t & -65537) | 128), n)
            : null
        );
      case 26:
      case 27:
      case 5:
        return Ke(n), null;
      case 13:
        if (
          (Cn(n), (t = n.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (n.alternate === null) throw Error(o(340));
          ds();
        }
        return (
          (t = n.flags), t & 65536 ? ((n.flags = (t & -65537) | 128), n) : null
        );
      case 19:
        return W(Zt), null;
      case 4:
        return Ct(), null;
      case 10:
        return An(n.type), null;
      case 22:
      case 23:
        return (
          Cn(n),
          Ru(),
          t !== null && W(Vi),
          (t = n.flags),
          t & 65536 ? ((n.flags = (t & -65537) | 128), n) : null
        );
      case 24:
        return An(Qt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Op(t, n) {
    switch ((du(n), n.tag)) {
      case 3:
        An(Qt), Ct();
        break;
      case 26:
      case 27:
      case 5:
        Ke(n);
        break;
      case 4:
        Ct();
        break;
      case 13:
        Cn(n);
        break;
      case 19:
        W(Zt);
        break;
      case 10:
        An(n.type);
        break;
      case 22:
      case 23:
        Cn(n), Ru(), t !== null && W(Vi);
        break;
      case 24:
        An(Qt);
    }
  }
  function Os(t, n) {
    try {
      var a = n.updateQueue,
        r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var l = r.next;
        a = l;
        do {
          if ((a.tag & t) === t) {
            r = void 0;
            var c = a.create,
              g = a.inst;
            (r = c()), (g.destroy = r);
          }
          a = a.next;
        } while (a !== l);
      }
    } catch (x) {
      _t(n, n.return, x);
    }
  }
  function Wn(t, n, a) {
    try {
      var r = n.updateQueue,
        l = r !== null ? r.lastEffect : null;
      if (l !== null) {
        var c = l.next;
        r = c;
        do {
          if ((r.tag & t) === t) {
            var g = r.inst,
              x = g.destroy;
            if (x !== void 0) {
              (g.destroy = void 0), (l = n);
              var A = a,
                L = x;
              try {
                L();
              } catch (q) {
                _t(l, A, q);
              }
            }
          }
          r = r.next;
        } while (r !== c);
      }
    } catch (q) {
      _t(n, n.return, q);
    }
  }
  function Dp(t) {
    var n = t.updateQueue;
    if (n !== null) {
      var a = t.stateNode;
      try {
        gm(n, a);
      } catch (r) {
        _t(t, t.return, r);
      }
    }
  }
  function Np(t, n, a) {
    (a.props = Li(t.type, t.memoizedProps)), (a.state = t.memoizedState);
    try {
      a.componentWillUnmount();
    } catch (r) {
      _t(t, n, r);
    }
  }
  function Ds(t, n) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var r = t.stateNode;
            break;
          case 30:
            r = t.stateNode;
            break;
          default:
            r = t.stateNode;
        }
        typeof a == "function" ? (t.refCleanup = a(r)) : (a.current = r);
      }
    } catch (l) {
      _t(t, n, l);
    }
  }
  function cn(t, n) {
    var a = t.ref,
      r = t.refCleanup;
    if (a !== null)
      if (typeof r == "function")
        try {
          r();
        } catch (l) {
          _t(t, n, l);
        } finally {
          (t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (l) {
          _t(t, n, l);
        }
      else a.current = null;
  }
  function jp(t) {
    var n = t.type,
      a = t.memoizedProps,
      r = t.stateNode;
    try {
      t: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && r.focus();
          break t;
        case "img":
          a.src ? (r.src = a.src) : a.srcSet && (r.srcset = a.srcSet);
      }
    } catch (l) {
      _t(t, t.return, l);
    }
  }
  function tc(t, n, a) {
    try {
      var r = t.stateNode;
      Pw(r, t.type, a, n), (r[ye] = n);
    } catch (l) {
      _t(t, t.return, l);
    }
  }
  function _p(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && si(t.type)) ||
      t.tag === 4
    );
  }
  function ec(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || _p(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (
          (t.tag === 27 && si(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        (t.child.return = t), (t = t.child);
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function nc(t, n, a) {
    var r = t.tag;
    if (r === 5 || r === 6)
      (t = t.stateNode),
        n
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
              ? a.ownerDocument.body
              : a
            ).insertBefore(t, n)
          : ((n =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a),
            n.appendChild(t),
            (a = a._reactRootContainer),
            a != null || n.onclick !== null || (n.onclick = xo));
    else if (
      r !== 4 &&
      (r === 27 && si(t.type) && ((a = t.stateNode), (n = null)),
      (t = t.child),
      t !== null)
    )
      for (nc(t, n, a), t = t.sibling; t !== null; )
        nc(t, n, a), (t = t.sibling);
  }
  function lo(t, n, a) {
    var r = t.tag;
    if (r === 5 || r === 6)
      (t = t.stateNode), n ? a.insertBefore(t, n) : a.appendChild(t);
    else if (
      r !== 4 &&
      (r === 27 && si(t.type) && (a = t.stateNode), (t = t.child), t !== null)
    )
      for (lo(t, n, a), t = t.sibling; t !== null; )
        lo(t, n, a), (t = t.sibling);
  }
  function Vp(t) {
    var n = t.stateNode,
      a = t.memoizedProps;
    try {
      for (var r = t.type, l = n.attributes; l.length; )
        n.removeAttributeNode(l[0]);
      se(n, r, a), (n[oe] = t), (n[ye] = a);
    } catch (c) {
      _t(t, t.return, c);
    }
  }
  var Dn = !1,
    Yt = !1,
    ic = !1,
    zp = typeof WeakSet == "function" ? WeakSet : Set,
    ee = null;
  function gw(t, n) {
    if (((t = t.containerInfo), (Cc = Co), (t = Xh(t)), eu(t))) {
      if ("selectionStart" in t)
        var a = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          a = ((a = t.ownerDocument) && a.defaultView) || window;
          var r = a.getSelection && a.getSelection();
          if (r && r.rangeCount !== 0) {
            a = r.anchorNode;
            var l = r.anchorOffset,
              c = r.focusNode;
            r = r.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var g = 0,
              x = -1,
              A = -1,
              L = 0,
              q = 0,
              X = t,
              P = null;
            e: for (;;) {
              for (
                var k;
                X !== a || (l !== 0 && X.nodeType !== 3) || (x = g + l),
                  X !== c || (r !== 0 && X.nodeType !== 3) || (A = g + r),
                  X.nodeType === 3 && (g += X.nodeValue.length),
                  (k = X.firstChild) !== null;

              )
                (P = X), (X = k);
              for (;;) {
                if (X === t) break e;
                if (
                  (P === a && ++L === l && (x = g),
                  P === c && ++q === r && (A = g),
                  (k = X.nextSibling) !== null)
                )
                  break;
                (X = P), (P = X.parentNode);
              }
              X = k;
            }
            a = x === -1 || A === -1 ? null : { start: x, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Mc = { focusedElem: t, selectionRange: a }, Co = !1, ee = n;
      ee !== null;

    )
      if (
        ((n = ee), (t = n.child), (n.subtreeFlags & 1024) !== 0 && t !== null)
      )
        (t.return = n), (ee = t);
      else
        for (; ee !== null; ) {
          switch (((n = ee), (c = n.alternate), (t = n.flags), n.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && c !== null) {
                (t = void 0),
                  (a = n),
                  (l = c.memoizedProps),
                  (c = c.memoizedState),
                  (r = a.stateNode);
                try {
                  var mt = Li(a.type, l, a.elementType === a.type);
                  (t = r.getSnapshotBeforeUpdate(mt, c)),
                    (r.__reactInternalSnapshotBeforeUpdate = t);
                } catch (lt) {
                  _t(a, a.return, lt);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = n.stateNode.containerInfo), (a = t.nodeType), a === 9)
                )
                  Nc(t);
                else if (a === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Nc(t);
                      break;
                    default:
                      t.textContent = "";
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
            default:
              if ((t & 1024) !== 0) throw Error(o(163));
          }
          if (((t = n.sibling), t !== null)) {
            (t.return = n.return), (ee = t);
            break;
          }
          ee = n.return;
        }
  }
  function Lp(t, n, a) {
    var r = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Jn(t, a), r & 4 && Os(5, a);
        break;
      case 1:
        if ((Jn(t, a), r & 4))
          if (((t = a.stateNode), n === null))
            try {
              t.componentDidMount();
            } catch (g) {
              _t(a, a.return, g);
            }
          else {
            var l = Li(a.type, n.memoizedProps);
            n = n.memoizedState;
            try {
              t.componentDidUpdate(l, n, t.__reactInternalSnapshotBeforeUpdate);
            } catch (g) {
              _t(a, a.return, g);
            }
          }
        r & 64 && Dp(a), r & 512 && Ds(a, a.return);
        break;
      case 3:
        if ((Jn(t, a), r & 64 && ((t = a.updateQueue), t !== null))) {
          if (((n = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                n = a.child.stateNode;
                break;
              case 1:
                n = a.child.stateNode;
            }
          try {
            gm(t, n);
          } catch (g) {
            _t(a, a.return, g);
          }
        }
        break;
      case 27:
        n === null && r & 4 && Vp(a);
      case 26:
      case 5:
        Jn(t, a), n === null && r & 4 && jp(a), r & 512 && Ds(a, a.return);
        break;
      case 12:
        Jn(t, a);
        break;
      case 13:
        Jn(t, a),
          r & 4 && Up(t, a),
          r & 64 &&
            ((t = a.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((a = Rw.bind(null, a)), Yw(t, a))));
        break;
      case 22:
        if (((r = a.memoizedState !== null || Dn), !r)) {
          (n = (n !== null && n.memoizedState !== null) || Yt), (l = Dn);
          var c = Yt;
          (Dn = r),
            (Yt = n) && !c ? $n(t, a, (a.subtreeFlags & 8772) !== 0) : Jn(t, a),
            (Dn = l),
            (Yt = c);
        }
        break;
      case 30:
        break;
      default:
        Jn(t, a);
    }
  }
  function Pp(t) {
    var n = t.alternate;
    n !== null && ((t.alternate = null), Pp(n)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((n = t.stateNode), n !== null && Ll(n)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null);
  }
  var Pt = null,
    be = !1;
  function Nn(t, n, a) {
    for (a = a.child; a !== null; ) kp(t, n, a), (a = a.sibling);
  }
  function kp(t, n, a) {
    if (Ee && typeof Ee.onCommitFiberUnmount == "function")
      try {
        Ee.onCommitFiberUnmount(Wa, a);
      } catch {}
    switch (a.tag) {
      case 26:
        Yt || cn(a, n),
          Nn(t, n, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a));
        break;
      case 27:
        Yt || cn(a, n);
        var r = Pt,
          l = be;
        si(a.type) && ((Pt = a.stateNode), (be = !1)),
          Nn(t, n, a),
          Us(a.stateNode),
          (Pt = r),
          (be = l);
        break;
      case 5:
        Yt || cn(a, n);
      case 6:
        if (
          ((r = Pt),
          (l = be),
          (Pt = null),
          Nn(t, n, a),
          (Pt = r),
          (be = l),
          Pt !== null)
        )
          if (be)
            try {
              (Pt.nodeType === 9
                ? Pt.body
                : Pt.nodeName === "HTML"
                ? Pt.ownerDocument.body
                : Pt
              ).removeChild(a.stateNode);
            } catch (c) {
              _t(a, n, c);
            }
          else
            try {
              Pt.removeChild(a.stateNode);
            } catch (c) {
              _t(a, n, c);
            }
        break;
      case 18:
        Pt !== null &&
          (be
            ? ((t = Pt),
              Ry(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t,
                a.stateNode
              ),
              Ks(t))
            : Ry(Pt, a.stateNode));
        break;
      case 4:
        (r = Pt),
          (l = be),
          (Pt = a.stateNode.containerInfo),
          (be = !0),
          Nn(t, n, a),
          (Pt = r),
          (be = l);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yt || Wn(2, a, n), Yt || Wn(4, a, n), Nn(t, n, a);
        break;
      case 1:
        Yt ||
          (cn(a, n),
          (r = a.stateNode),
          typeof r.componentWillUnmount == "function" && Np(a, n, r)),
          Nn(t, n, a);
        break;
      case 21:
        Nn(t, n, a);
        break;
      case 22:
        (Yt = (r = Yt) || a.memoizedState !== null), Nn(t, n, a), (Yt = r);
        break;
      default:
        Nn(t, n, a);
    }
  }
  function Up(t, n) {
    if (
      n.memoizedState === null &&
      ((t = n.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Ks(t);
      } catch (a) {
        _t(n, n.return, a);
      }
  }
  function vw(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var n = t.stateNode;
        return n === null && (n = t.stateNode = new zp()), n;
      case 22:
        return (
          (t = t.stateNode),
          (n = t._retryCache),
          n === null && (n = t._retryCache = new zp()),
          n
        );
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ac(t, n) {
    var a = vw(t);
    n.forEach(function (r) {
      var l = Cw.bind(null, t, r);
      a.has(r) || (a.add(r), r.then(l, l));
    });
  }
  function Me(t, n) {
    var a = n.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var l = a[r],
          c = t,
          g = n,
          x = g;
        t: for (; x !== null; ) {
          switch (x.tag) {
            case 27:
              if (si(x.type)) {
                (Pt = x.stateNode), (be = !1);
                break t;
              }
              break;
            case 5:
              (Pt = x.stateNode), (be = !1);
              break t;
            case 3:
            case 4:
              (Pt = x.stateNode.containerInfo), (be = !0);
              break t;
          }
          x = x.return;
        }
        if (Pt === null) throw Error(o(160));
        kp(c, g, l),
          (Pt = null),
          (be = !1),
          (c = l.alternate),
          c !== null && (c.return = null),
          (l.return = null);
      }
    if (n.subtreeFlags & 13878)
      for (n = n.child; n !== null; ) Bp(n, t), (n = n.sibling);
  }
  var Ze = null;
  function Bp(t, n) {
    var a = t.alternate,
      r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Me(n, t),
          Oe(t),
          r & 4 && (Wn(3, t, t.return), Os(3, t), Wn(5, t, t.return));
        break;
      case 1:
        Me(n, t),
          Oe(t),
          r & 512 && (Yt || a === null || cn(a, a.return)),
          r & 64 &&
            Dn &&
            ((t = t.updateQueue),
            t !== null &&
              ((r = t.callbacks),
              r !== null &&
                ((a = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = a === null ? r : a.concat(r)))));
        break;
      case 26:
        var l = Ze;
        if (
          (Me(n, t),
          Oe(t),
          r & 512 && (Yt || a === null || cn(a, a.return)),
          r & 4)
        ) {
          var c = a !== null ? a.memoizedState : null;
          if (((r = t.memoizedState), a === null))
            if (r === null)
              if (t.stateNode === null) {
                t: {
                  (r = t.type),
                    (a = t.memoizedProps),
                    (l = l.ownerDocument || l);
                  e: switch (r) {
                    case "title":
                      (c = l.getElementsByTagName("title")[0]),
                        (!c ||
                          c[ts] ||
                          c[oe] ||
                          c.namespaceURI === "http://www.w3.org/2000/svg" ||
                          c.hasAttribute("itemprop")) &&
                          ((c = l.createElement(r)),
                          l.head.insertBefore(
                            c,
                            l.querySelector("head > title")
                          )),
                        se(c, r, a),
                        (c[oe] = t),
                        $t(c),
                        (r = c);
                      break t;
                    case "link":
                      var g = Vy("link", "href", l).get(r + (a.href || ""));
                      if (g) {
                        for (var x = 0; x < g.length; x++)
                          if (
                            ((c = g[x]),
                            c.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              c.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              c.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              c.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            g.splice(x, 1);
                            break e;
                          }
                      }
                      (c = l.createElement(r)),
                        se(c, r, a),
                        l.head.appendChild(c);
                      break;
                    case "meta":
                      if (
                        (g = Vy("meta", "content", l).get(
                          r + (a.content || "")
                        ))
                      ) {
                        for (x = 0; x < g.length; x++)
                          if (
                            ((c = g[x]),
                            c.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              c.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              c.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              c.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              c.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            g.splice(x, 1);
                            break e;
                          }
                      }
                      (c = l.createElement(r)),
                        se(c, r, a),
                        l.head.appendChild(c);
                      break;
                    default:
                      throw Error(o(468, r));
                  }
                  (c[oe] = t), $t(c), (r = c);
                }
                t.stateNode = r;
              } else zy(l, t.type, t.stateNode);
            else t.stateNode = _y(l, r, t.memoizedProps);
          else
            c !== r
              ? (c === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : c.count--,
                r === null
                  ? zy(l, t.type, t.stateNode)
                  : _y(l, r, t.memoizedProps))
              : r === null &&
                t.stateNode !== null &&
                tc(t, t.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        Me(n, t),
          Oe(t),
          r & 512 && (Yt || a === null || cn(a, a.return)),
          a !== null && r & 4 && tc(t, t.memoizedProps, a.memoizedProps);
        break;
      case 5:
        if (
          (Me(n, t),
          Oe(t),
          r & 512 && (Yt || a === null || cn(a, a.return)),
          t.flags & 32)
        ) {
          l = t.stateNode;
          try {
            na(l, "");
          } catch (k) {
            _t(t, t.return, k);
          }
        }
        r & 4 &&
          t.stateNode != null &&
          ((l = t.memoizedProps), tc(t, l, a !== null ? a.memoizedProps : l)),
          r & 1024 && (ic = !0);
        break;
      case 6:
        if ((Me(n, t), Oe(t), r & 4)) {
          if (t.stateNode === null) throw Error(o(162));
          (r = t.memoizedProps), (a = t.stateNode);
          try {
            a.nodeValue = r;
          } catch (k) {
            _t(t, t.return, k);
          }
        }
        break;
      case 3:
        if (
          ((Eo = null),
          (l = Ze),
          (Ze = wo(n.containerInfo)),
          Me(n, t),
          (Ze = l),
          Oe(t),
          r & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Ks(n.containerInfo);
          } catch (k) {
            _t(t, t.return, k);
          }
        ic && ((ic = !1), Hp(t));
        break;
      case 4:
        (r = Ze),
          (Ze = wo(t.stateNode.containerInfo)),
          Me(n, t),
          Oe(t),
          (Ze = r);
        break;
      case 12:
        Me(n, t), Oe(t);
        break;
      case 13:
        Me(n, t),
          Oe(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (cc = on()),
          r & 4 &&
            ((r = t.updateQueue),
            r !== null && ((t.updateQueue = null), ac(t, r)));
        break;
      case 22:
        l = t.memoizedState !== null;
        var A = a !== null && a.memoizedState !== null,
          L = Dn,
          q = Yt;
        if (
          ((Dn = L || l),
          (Yt = q || A),
          Me(n, t),
          (Yt = q),
          (Dn = L),
          Oe(t),
          r & 8192)
        )
          t: for (
            n = t.stateNode,
              n._visibility = l ? n._visibility & -2 : n._visibility | 1,
              l && (a === null || A || Dn || Yt || Pi(t)),
              a = null,
              n = t;
            ;

          ) {
            if (n.tag === 5 || n.tag === 26) {
              if (a === null) {
                A = a = n;
                try {
                  if (((c = A.stateNode), l))
                    (g = c.style),
                      typeof g.setProperty == "function"
                        ? g.setProperty("display", "none", "important")
                        : (g.display = "none");
                  else {
                    x = A.stateNode;
                    var X = A.memoizedProps.style,
                      P =
                        X != null && X.hasOwnProperty("display")
                          ? X.display
                          : null;
                    x.style.display =
                      P == null || typeof P == "boolean" ? "" : ("" + P).trim();
                  }
                } catch (k) {
                  _t(A, A.return, k);
                }
              }
            } else if (n.tag === 6) {
              if (a === null) {
                A = n;
                try {
                  A.stateNode.nodeValue = l ? "" : A.memoizedProps;
                } catch (k) {
                  _t(A, A.return, k);
                }
              }
            } else if (
              ((n.tag !== 22 && n.tag !== 23) ||
                n.memoizedState === null ||
                n === t) &&
              n.child !== null
            ) {
              (n.child.return = n), (n = n.child);
              continue;
            }
            if (n === t) break t;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === t) break t;
              a === n && (a = null), (n = n.return);
            }
            a === n && (a = null),
              (n.sibling.return = n.return),
              (n = n.sibling);
          }
        r & 4 &&
          ((r = t.updateQueue),
          r !== null &&
            ((a = r.retryQueue),
            a !== null && ((r.retryQueue = null), ac(t, a))));
        break;
      case 19:
        Me(n, t),
          Oe(t),
          r & 4 &&
            ((r = t.updateQueue),
            r !== null && ((t.updateQueue = null), ac(t, r)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Me(n, t), Oe(t);
    }
  }
  function Oe(t) {
    var n = t.flags;
    if (n & 2) {
      try {
        for (var a, r = t.return; r !== null; ) {
          if (_p(r)) {
            a = r;
            break;
          }
          r = r.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var l = a.stateNode,
              c = ec(t);
            lo(t, c, l);
            break;
          case 5:
            var g = a.stateNode;
            a.flags & 32 && (na(g, ""), (a.flags &= -33));
            var x = ec(t);
            lo(t, x, g);
            break;
          case 3:
          case 4:
            var A = a.stateNode.containerInfo,
              L = ec(t);
            nc(t, L, A);
            break;
          default:
            throw Error(o(161));
        }
      } catch (q) {
        _t(t, t.return, q);
      }
      t.flags &= -3;
    }
    n & 4096 && (t.flags &= -4097);
  }
  function Hp(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var n = t;
        Hp(n),
          n.tag === 5 && n.flags & 1024 && n.stateNode.reset(),
          (t = t.sibling);
      }
  }
  function Jn(t, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; ) Lp(t, n.alternate, n), (n = n.sibling);
  }
  function Pi(t) {
    for (t = t.child; t !== null; ) {
      var n = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Wn(4, n, n.return), Pi(n);
          break;
        case 1:
          cn(n, n.return);
          var a = n.stateNode;
          typeof a.componentWillUnmount == "function" && Np(n, n.return, a),
            Pi(n);
          break;
        case 27:
          Us(n.stateNode);
        case 26:
        case 5:
          cn(n, n.return), Pi(n);
          break;
        case 22:
          n.memoizedState === null && Pi(n);
          break;
        case 30:
          Pi(n);
          break;
        default:
          Pi(n);
      }
      t = t.sibling;
    }
  }
  function $n(t, n, a) {
    for (a = a && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null; ) {
      var r = n.alternate,
        l = t,
        c = n,
        g = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          $n(l, c, a), Os(4, c);
          break;
        case 1:
          if (
            ($n(l, c, a),
            (r = c),
            (l = r.stateNode),
            typeof l.componentDidMount == "function")
          )
            try {
              l.componentDidMount();
            } catch (L) {
              _t(r, r.return, L);
            }
          if (((r = c), (l = r.updateQueue), l !== null)) {
            var x = r.stateNode;
            try {
              var A = l.shared.hiddenCallbacks;
              if (A !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < A.length; l++)
                  ym(A[l], x);
            } catch (L) {
              _t(r, r.return, L);
            }
          }
          a && g & 64 && Dp(c), Ds(c, c.return);
          break;
        case 27:
          Vp(c);
        case 26:
        case 5:
          $n(l, c, a), a && r === null && g & 4 && jp(c), Ds(c, c.return);
          break;
        case 12:
          $n(l, c, a);
          break;
        case 13:
          $n(l, c, a), a && g & 4 && Up(l, c);
          break;
        case 22:
          c.memoizedState === null && $n(l, c, a), Ds(c, c.return);
          break;
        case 30:
          break;
        default:
          $n(l, c, a);
      }
      n = n.sibling;
    }
  }
  function sc(t, n) {
    var a = null;
    t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (a = t.memoizedState.cachePool.pool),
      (t = null),
      n.memoizedState !== null &&
        n.memoizedState.cachePool !== null &&
        (t = n.memoizedState.cachePool.pool),
      t !== a && (t != null && t.refCount++, a != null && ps(a));
  }
  function rc(t, n) {
    (t = null),
      n.alternate !== null && (t = n.alternate.memoizedState.cache),
      (n = n.memoizedState.cache),
      n !== t && (n.refCount++, t != null && ps(t));
  }
  function fn(t, n, a, r) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) qp(t, n, a, r), (n = n.sibling);
  }
  function qp(t, n, a, r) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        fn(t, n, a, r), l & 2048 && Os(9, n);
        break;
      case 1:
        fn(t, n, a, r);
        break;
      case 3:
        fn(t, n, a, r),
          l & 2048 &&
            ((t = null),
            n.alternate !== null && (t = n.alternate.memoizedState.cache),
            (n = n.memoizedState.cache),
            n !== t && (n.refCount++, t != null && ps(t)));
        break;
      case 12:
        if (l & 2048) {
          fn(t, n, a, r), (t = n.stateNode);
          try {
            var c = n.memoizedProps,
              g = c.id,
              x = c.onPostCommit;
            typeof x == "function" &&
              x(
                g,
                n.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0
              );
          } catch (A) {
            _t(n, n.return, A);
          }
        } else fn(t, n, a, r);
        break;
      case 13:
        fn(t, n, a, r);
        break;
      case 23:
        break;
      case 22:
        (c = n.stateNode),
          (g = n.alternate),
          n.memoizedState !== null
            ? c._visibility & 2
              ? fn(t, n, a, r)
              : Ns(t, n)
            : c._visibility & 2
            ? fn(t, n, a, r)
            : ((c._visibility |= 2),
              Sa(t, n, a, r, (n.subtreeFlags & 10256) !== 0)),
          l & 2048 && sc(g, n);
        break;
      case 24:
        fn(t, n, a, r), l & 2048 && rc(n.alternate, n);
        break;
      default:
        fn(t, n, a, r);
    }
  }
  function Sa(t, n, a, r, l) {
    for (l = l && (n.subtreeFlags & 10256) !== 0, n = n.child; n !== null; ) {
      var c = t,
        g = n,
        x = a,
        A = r,
        L = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          Sa(c, g, x, A, l), Os(8, g);
          break;
        case 23:
          break;
        case 22:
          var q = g.stateNode;
          g.memoizedState !== null
            ? q._visibility & 2
              ? Sa(c, g, x, A, l)
              : Ns(c, g)
            : ((q._visibility |= 2), Sa(c, g, x, A, l)),
            l && L & 2048 && sc(g.alternate, g);
          break;
        case 24:
          Sa(c, g, x, A, l), l && L & 2048 && rc(g.alternate, g);
          break;
        default:
          Sa(c, g, x, A, l);
      }
      n = n.sibling;
    }
  }
  function Ns(t, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var a = t,
          r = n,
          l = r.flags;
        switch (r.tag) {
          case 22:
            Ns(a, r), l & 2048 && sc(r.alternate, r);
            break;
          case 24:
            Ns(a, r), l & 2048 && rc(r.alternate, r);
            break;
          default:
            Ns(a, r);
        }
        n = n.sibling;
      }
  }
  var js = 8192;
  function wa(t) {
    if (t.subtreeFlags & js)
      for (t = t.child; t !== null; ) Gp(t), (t = t.sibling);
  }
  function Gp(t) {
    switch (t.tag) {
      case 26:
        wa(t),
          t.flags & js &&
            t.memoizedState !== null &&
            iT(Ze, t.memoizedState, t.memoizedProps);
        break;
      case 5:
        wa(t);
        break;
      case 3:
      case 4:
        var n = Ze;
        (Ze = wo(t.stateNode.containerInfo)), wa(t), (Ze = n);
        break;
      case 22:
        t.memoizedState === null &&
          ((n = t.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = js), (js = 16777216), wa(t), (js = n))
            : wa(t));
        break;
      default:
        wa(t);
    }
  }
  function Yp(t) {
    var n = t.alternate;
    if (n !== null && ((t = n.child), t !== null)) {
      n.child = null;
      do (n = t.sibling), (t.sibling = null), (t = n);
      while (t !== null);
    }
  }
  function _s(t) {
    var n = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (n !== null)
        for (var a = 0; a < n.length; a++) {
          var r = n[a];
          (ee = r), Xp(r, t);
        }
      Yp(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) Fp(t), (t = t.sibling);
  }
  function Fp(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        _s(t), t.flags & 2048 && Wn(9, t, t.return);
        break;
      case 3:
        _s(t);
        break;
      case 12:
        _s(t);
        break;
      case 22:
        var n = t.stateNode;
        t.memoizedState !== null &&
        n._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((n._visibility &= -3), uo(t))
          : _s(t);
        break;
      default:
        _s(t);
    }
  }
  function uo(t) {
    var n = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (n !== null)
        for (var a = 0; a < n.length; a++) {
          var r = n[a];
          (ee = r), Xp(r, t);
        }
      Yp(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((n = t), n.tag)) {
        case 0:
        case 11:
        case 15:
          Wn(8, n, n.return), uo(n);
          break;
        case 22:
          (a = n.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), uo(n));
          break;
        default:
          uo(n);
      }
      t = t.sibling;
    }
  }
  function Xp(t, n) {
    for (; ee !== null; ) {
      var a = ee;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Wn(8, a, n);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var r = a.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          ps(a.memoizedState.cache);
      }
      if (((r = a.child), r !== null)) (r.return = a), (ee = r);
      else
        t: for (a = t; ee !== null; ) {
          r = ee;
          var l = r.sibling,
            c = r.return;
          if ((Pp(r), r === a)) {
            ee = null;
            break t;
          }
          if (l !== null) {
            (l.return = c), (ee = l);
            break t;
          }
          ee = c;
        }
    }
  }
  var bw = {
      getCacheForType: function (t) {
        var n = le(Qt),
          a = n.data.get(t);
        return a === void 0 && ((a = t()), n.data.set(t, a)), a;
      },
    },
    xw = typeof WeakMap == "function" ? WeakMap : Map,
    Mt = 0,
    Vt = null,
    xt = null,
    Tt = 0,
    Ot = 0,
    De = null,
    ti = !1,
    Ta = !1,
    oc = !1,
    jn = 0,
    Ht = 0,
    ei = 0,
    ki = 0,
    lc = 0,
    Ge = 0,
    Ea = 0,
    Vs = null,
    xe = null,
    uc = !1,
    cc = 0,
    co = 1 / 0,
    fo = null,
    ni = null,
    ae = 0,
    ii = null,
    Aa = null,
    Ra = 0,
    fc = 0,
    dc = null,
    Kp = null,
    zs = 0,
    hc = null;
  function Ne() {
    if ((Mt & 2) !== 0 && Tt !== 0) return Tt & -Tt;
    if (_.T !== null) {
      var t = ha;
      return t !== 0 ? t : xc();
    }
    return uh();
  }
  function Qp() {
    Ge === 0 && (Ge = (Tt & 536870912) === 0 || At ? sh() : 536870912);
    var t = qe.current;
    return t !== null && (t.flags |= 32), Ge;
  }
  function je(t, n, a) {
    ((t === Vt && (Ot === 2 || Ot === 9)) || t.cancelPendingCommit !== null) &&
      (Ca(t, 0), ai(t, Tt, Ge, !1)),
      $a(t, a),
      ((Mt & 2) === 0 || t !== Vt) &&
        (t === Vt &&
          ((Mt & 2) === 0 && (ki |= a), Ht === 4 && ai(t, Tt, Ge, !1)),
        dn(t));
  }
  function Zp(t, n, a) {
    if ((Mt & 6) !== 0) throw Error(o(327));
    var r = (!a && (n & 124) === 0 && (n & t.expiredLanes) === 0) || Ja(t, n),
      l = r ? Tw(t, n) : yc(t, n, !0),
      c = r;
    do {
      if (l === 0) {
        Ta && !r && ai(t, n, 0, !1);
        break;
      } else {
        if (((a = t.current.alternate), c && !Sw(a))) {
          (l = yc(t, n, !1)), (c = !1);
          continue;
        }
        if (l === 2) {
          if (((c = n), t.errorRecoveryDisabledLanes & c)) var g = 0;
          else
            (g = t.pendingLanes & -536870913),
              (g = g !== 0 ? g : g & 536870912 ? 536870912 : 0);
          if (g !== 0) {
            n = g;
            t: {
              var x = t;
              l = Vs;
              var A = x.current.memoizedState.isDehydrated;
              if ((A && (Ca(x, g).flags |= 256), (g = yc(x, g, !1)), g !== 2)) {
                if (oc && !A) {
                  (x.errorRecoveryDisabledLanes |= c), (ki |= c), (l = 4);
                  break t;
                }
                (c = xe),
                  (xe = l),
                  c !== null && (xe === null ? (xe = c) : xe.push.apply(xe, c));
              }
              l = g;
            }
            if (((c = !1), l !== 2)) continue;
          }
        }
        if (l === 1) {
          Ca(t, 0), ai(t, n, 0, !0);
          break;
        }
        t: {
          switch (((r = t), (c = l), c)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((n & 4194048) !== n) break;
            case 6:
              ai(r, n, Ge, !ti);
              break t;
            case 2:
              xe = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((n & 62914560) === n && ((l = cc + 300 - on()), 10 < l)) {
            if ((ai(r, n, Ge, !ti), wr(r, 0, !0) !== 0)) break t;
            r.timeoutHandle = Ey(
              Ip.bind(null, r, a, xe, fo, uc, n, Ge, ki, Ea, ti, c, 2, -0, 0),
              l
            );
            break t;
          }
          Ip(r, a, xe, fo, uc, n, Ge, ki, Ea, ti, c, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    dn(t);
  }
  function Ip(t, n, a, r, l, c, g, x, A, L, q, X, P, k) {
    if (
      ((t.timeoutHandle = -1),
      (X = n.subtreeFlags),
      (X & 8192 || (X & 16785408) === 16785408) &&
        ((qs = { stylesheets: null, count: 0, unsuspend: nT }),
        Gp(n),
        (X = aT()),
        X !== null))
    ) {
      (t.cancelPendingCommit = X(
        iy.bind(null, t, n, c, a, r, l, g, x, A, q, 1, P, k)
      )),
        ai(t, c, g, !L);
      return;
    }
    iy(t, n, c, a, r, l, g, x, A);
  }
  function Sw(t) {
    for (var n = t; ; ) {
      var a = n.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        n.flags & 16384 &&
        ((a = n.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var r = 0; r < a.length; r++) {
          var l = a[r],
            c = l.getSnapshot;
          l = l.value;
          try {
            if (!Re(c(), l)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = n.child), n.subtreeFlags & 16384 && a !== null))
        (a.return = n), (n = a);
      else {
        if (n === t) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === t) return !0;
          n = n.return;
        }
        (n.sibling.return = n.return), (n = n.sibling);
      }
    }
    return !0;
  }
  function ai(t, n, a, r) {
    (n &= ~lc),
      (n &= ~ki),
      (t.suspendedLanes |= n),
      (t.pingedLanes &= ~n),
      r && (t.warmLanes |= n),
      (r = t.expirationTimes);
    for (var l = n; 0 < l; ) {
      var c = 31 - Ae(l),
        g = 1 << c;
      (r[c] = -1), (l &= ~g);
    }
    a !== 0 && oh(t, a, n);
  }
  function ho() {
    return (Mt & 6) === 0 ? (Ls(0), !1) : !0;
  }
  function mc() {
    if (xt !== null) {
      if (Ot === 0) var t = xt.return;
      else (t = xt), (En = ji = null), Nu(t), (ba = null), (Rs = 0), (t = xt);
      for (; t !== null; ) Op(t.alternate, t), (t = t.return);
      xt = null;
    }
  }
  function Ca(t, n) {
    var a = t.timeoutHandle;
    a !== -1 && ((t.timeoutHandle = -1), Uw(a)),
      (a = t.cancelPendingCommit),
      a !== null && ((t.cancelPendingCommit = null), a()),
      mc(),
      (Vt = t),
      (xt = a = Sn(t.current, null)),
      (Tt = n),
      (Ot = 0),
      (De = null),
      (ti = !1),
      (Ta = Ja(t, n)),
      (oc = !1),
      (Ea = Ge = lc = ki = ei = Ht = 0),
      (xe = Vs = null),
      (uc = !1),
      (n & 8) !== 0 && (n |= n & 32);
    var r = t.entangledLanes;
    if (r !== 0)
      for (t = t.entanglements, r &= n; 0 < r; ) {
        var l = 31 - Ae(r),
          c = 1 << l;
        (n |= t[l]), (r &= ~c);
      }
    return (jn = n), Vr(), a;
  }
  function Wp(t, n) {
    (gt = null),
      (_.H = $r),
      n === gs || n === Gr
        ? ((n = mm()), (Ot = 3))
        : n === fm
        ? ((n = mm()), (Ot = 4))
        : (Ot =
            n === pp
              ? 8
              : n !== null &&
                typeof n == "object" &&
                typeof n.then == "function"
              ? 6
              : 1),
      (De = n),
      xt === null && ((Ht = 1), ao(t, ke(n, t.current)));
  }
  function Jp() {
    var t = _.H;
    return (_.H = $r), t === null ? $r : t;
  }
  function $p() {
    var t = _.A;
    return (_.A = bw), t;
  }
  function pc() {
    (Ht = 4),
      ti || ((Tt & 4194048) !== Tt && qe.current !== null) || (Ta = !0),
      ((ei & 134217727) === 0 && (ki & 134217727) === 0) ||
        Vt === null ||
        ai(Vt, Tt, Ge, !1);
  }
  function yc(t, n, a) {
    var r = Mt;
    Mt |= 2;
    var l = Jp(),
      c = $p();
    (Vt !== t || Tt !== n) && ((fo = null), Ca(t, n)), (n = !1);
    var g = Ht;
    t: do
      try {
        if (Ot !== 0 && xt !== null) {
          var x = xt,
            A = De;
          switch (Ot) {
            case 8:
              mc(), (g = 6);
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              qe.current === null && (n = !0);
              var L = Ot;
              if (((Ot = 0), (De = null), Ma(t, x, A, L), a && Ta)) {
                g = 0;
                break t;
              }
              break;
            default:
              (L = Ot), (Ot = 0), (De = null), Ma(t, x, A, L);
          }
        }
        ww(), (g = Ht);
        break;
      } catch (q) {
        Wp(t, q);
      }
    while (!0);
    return (
      n && t.shellSuspendCounter++,
      (En = ji = null),
      (Mt = r),
      (_.H = l),
      (_.A = c),
      xt === null && ((Vt = null), (Tt = 0), Vr()),
      g
    );
  }
  function ww() {
    for (; xt !== null; ) ty(xt);
  }
  function Tw(t, n) {
    var a = Mt;
    Mt |= 2;
    var r = Jp(),
      l = $p();
    Vt !== t || Tt !== n
      ? ((fo = null), (co = on() + 500), Ca(t, n))
      : (Ta = Ja(t, n));
    t: do
      try {
        if (Ot !== 0 && xt !== null) {
          n = xt;
          var c = De;
          e: switch (Ot) {
            case 1:
              (Ot = 0), (De = null), Ma(t, n, c, 1);
              break;
            case 2:
            case 9:
              if (dm(c)) {
                (Ot = 0), (De = null), ey(n);
                break;
              }
              (n = function () {
                (Ot !== 2 && Ot !== 9) || Vt !== t || (Ot = 7), dn(t);
              }),
                c.then(n, n);
              break t;
            case 3:
              Ot = 7;
              break t;
            case 4:
              Ot = 5;
              break t;
            case 7:
              dm(c)
                ? ((Ot = 0), (De = null), ey(n))
                : ((Ot = 0), (De = null), Ma(t, n, c, 7));
              break;
            case 5:
              var g = null;
              switch (xt.tag) {
                case 26:
                  g = xt.memoizedState;
                case 5:
                case 27:
                  var x = xt;
                  if (!g || Ly(g)) {
                    (Ot = 0), (De = null);
                    var A = x.sibling;
                    if (A !== null) xt = A;
                    else {
                      var L = x.return;
                      L !== null ? ((xt = L), mo(L)) : (xt = null);
                    }
                    break e;
                  }
              }
              (Ot = 0), (De = null), Ma(t, n, c, 5);
              break;
            case 6:
              (Ot = 0), (De = null), Ma(t, n, c, 6);
              break;
            case 8:
              mc(), (Ht = 6);
              break t;
            default:
              throw Error(o(462));
          }
        }
        Ew();
        break;
      } catch (q) {
        Wp(t, q);
      }
    while (!0);
    return (
      (En = ji = null),
      (_.H = r),
      (_.A = l),
      (Mt = a),
      xt !== null ? 0 : ((Vt = null), (Tt = 0), Vr(), Ht)
    );
  }
  function Ew() {
    for (; xt !== null && !X1(); ) ty(xt);
  }
  function ty(t) {
    var n = Cp(t.alternate, t, jn);
    (t.memoizedProps = t.pendingProps), n === null ? mo(t) : (xt = n);
  }
  function ey(t) {
    var n = t,
      a = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = Sp(a, n, n.pendingProps, n.type, void 0, Tt);
        break;
      case 11:
        n = Sp(a, n, n.pendingProps, n.type.render, n.ref, Tt);
        break;
      case 5:
        Nu(n);
      default:
        Op(a, n), (n = xt = nm(n, jn)), (n = Cp(a, n, jn));
    }
    (t.memoizedProps = t.pendingProps), n === null ? mo(t) : (xt = n);
  }
  function Ma(t, n, a, r) {
    (En = ji = null), Nu(n), (ba = null), (Rs = 0);
    var l = n.return;
    try {
      if (hw(t, l, n, a, Tt)) {
        (Ht = 1), ao(t, ke(a, t.current)), (xt = null);
        return;
      }
    } catch (c) {
      if (l !== null) throw ((xt = l), c);
      (Ht = 1), ao(t, ke(a, t.current)), (xt = null);
      return;
    }
    n.flags & 32768
      ? (At || r === 1
          ? (t = !0)
          : Ta || (Tt & 536870912) !== 0
          ? (t = !1)
          : ((ti = t = !0),
            (r === 2 || r === 9 || r === 3 || r === 6) &&
              ((r = qe.current),
              r !== null && r.tag === 13 && (r.flags |= 16384))),
        ny(n, t))
      : mo(n);
  }
  function mo(t) {
    var n = t;
    do {
      if ((n.flags & 32768) !== 0) {
        ny(n, ti);
        return;
      }
      t = n.return;
      var a = pw(n.alternate, n, jn);
      if (a !== null) {
        xt = a;
        return;
      }
      if (((n = n.sibling), n !== null)) {
        xt = n;
        return;
      }
      xt = n = t;
    } while (n !== null);
    Ht === 0 && (Ht = 5);
  }
  function ny(t, n) {
    do {
      var a = yw(t.alternate, t);
      if (a !== null) {
        (a.flags &= 32767), (xt = a);
        return;
      }
      if (
        ((a = t.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !n && ((t = t.sibling), t !== null))
      ) {
        xt = t;
        return;
      }
      xt = t = a;
    } while (t !== null);
    (Ht = 6), (xt = null);
  }
  function iy(t, n, a, r, l, c, g, x, A) {
    t.cancelPendingCommit = null;
    do po();
    while (ae !== 0);
    if ((Mt & 6) !== 0) throw Error(o(327));
    if (n !== null) {
      if (n === t.current) throw Error(o(177));
      if (
        ((c = n.lanes | n.childLanes),
        (c |= ru),
        nS(t, a, c, g, x, A),
        t === Vt && ((xt = Vt = null), (Tt = 0)),
        (Aa = n),
        (ii = t),
        (Ra = a),
        (fc = c),
        (dc = l),
        (Kp = r),
        (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Mw(br, function () {
              return ly(), null;
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (r = (n.flags & 13878) !== 0),
        (n.subtreeFlags & 13878) !== 0 || r)
      ) {
        (r = _.T), (_.T = null), (l = Q.p), (Q.p = 2), (g = Mt), (Mt |= 4);
        try {
          gw(t, n, a);
        } finally {
          (Mt = g), (Q.p = l), (_.T = r);
        }
      }
      (ae = 1), ay(), sy(), ry();
    }
  }
  function ay() {
    if (ae === 1) {
      ae = 0;
      var t = ii,
        n = Aa,
        a = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || a) {
        (a = _.T), (_.T = null);
        var r = Q.p;
        Q.p = 2;
        var l = Mt;
        Mt |= 4;
        try {
          Bp(n, t);
          var c = Mc,
            g = Xh(t.containerInfo),
            x = c.focusedElem,
            A = c.selectionRange;
          if (
            g !== x &&
            x &&
            x.ownerDocument &&
            Fh(x.ownerDocument.documentElement, x)
          ) {
            if (A !== null && eu(x)) {
              var L = A.start,
                q = A.end;
              if ((q === void 0 && (q = L), "selectionStart" in x))
                (x.selectionStart = L),
                  (x.selectionEnd = Math.min(q, x.value.length));
              else {
                var X = x.ownerDocument || document,
                  P = (X && X.defaultView) || window;
                if (P.getSelection) {
                  var k = P.getSelection(),
                    mt = x.textContent.length,
                    lt = Math.min(A.start, mt),
                    jt = A.end === void 0 ? lt : Math.min(A.end, mt);
                  !k.extend && lt > jt && ((g = jt), (jt = lt), (lt = g));
                  var D = Yh(x, lt),
                    O = Yh(x, jt);
                  if (
                    D &&
                    O &&
                    (k.rangeCount !== 1 ||
                      k.anchorNode !== D.node ||
                      k.anchorOffset !== D.offset ||
                      k.focusNode !== O.node ||
                      k.focusOffset !== O.offset)
                  ) {
                    var V = X.createRange();
                    V.setStart(D.node, D.offset),
                      k.removeAllRanges(),
                      lt > jt
                        ? (k.addRange(V), k.extend(O.node, O.offset))
                        : (V.setEnd(O.node, O.offset), k.addRange(V));
                  }
                }
              }
            }
            for (X = [], k = x; (k = k.parentNode); )
              k.nodeType === 1 &&
                X.push({ element: k, left: k.scrollLeft, top: k.scrollTop });
            for (
              typeof x.focus == "function" && x.focus(), x = 0;
              x < X.length;
              x++
            ) {
              var Y = X[x];
              (Y.element.scrollLeft = Y.left), (Y.element.scrollTop = Y.top);
            }
          }
          (Co = !!Cc), (Mc = Cc = null);
        } finally {
          (Mt = l), (Q.p = r), (_.T = a);
        }
      }
      (t.current = n), (ae = 2);
    }
  }
  function sy() {
    if (ae === 2) {
      ae = 0;
      var t = ii,
        n = Aa,
        a = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || a) {
        (a = _.T), (_.T = null);
        var r = Q.p;
        Q.p = 2;
        var l = Mt;
        Mt |= 4;
        try {
          Lp(t, n.alternate, n);
        } finally {
          (Mt = l), (Q.p = r), (_.T = a);
        }
      }
      ae = 3;
    }
  }
  function ry() {
    if (ae === 4 || ae === 3) {
      (ae = 0), K1();
      var t = ii,
        n = Aa,
        a = Ra,
        r = Kp;
      (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0
        ? (ae = 5)
        : ((ae = 0), (Aa = ii = null), oy(t, t.pendingLanes));
      var l = t.pendingLanes;
      if (
        (l === 0 && (ni = null),
        Vl(a),
        (n = n.stateNode),
        Ee && typeof Ee.onCommitFiberRoot == "function")
      )
        try {
          Ee.onCommitFiberRoot(Wa, n, void 0, (n.current.flags & 128) === 128);
        } catch {}
      if (r !== null) {
        (n = _.T), (l = Q.p), (Q.p = 2), (_.T = null);
        try {
          for (var c = t.onRecoverableError, g = 0; g < r.length; g++) {
            var x = r[g];
            c(x.value, { componentStack: x.stack });
          }
        } finally {
          (_.T = n), (Q.p = l);
        }
      }
      (Ra & 3) !== 0 && po(),
        dn(t),
        (l = t.pendingLanes),
        (a & 4194090) !== 0 && (l & 42) !== 0
          ? t === hc
            ? zs++
            : ((zs = 0), (hc = t))
          : (zs = 0),
        Ls(0);
    }
  }
  function oy(t, n) {
    (t.pooledCacheLanes &= n) === 0 &&
      ((n = t.pooledCache), n != null && ((t.pooledCache = null), ps(n)));
  }
  function po(t) {
    return ay(), sy(), ry(), ly();
  }
  function ly() {
    if (ae !== 5) return !1;
    var t = ii,
      n = fc;
    fc = 0;
    var a = Vl(Ra),
      r = _.T,
      l = Q.p;
    try {
      (Q.p = 32 > a ? 32 : a), (_.T = null), (a = dc), (dc = null);
      var c = ii,
        g = Ra;
      if (((ae = 0), (Aa = ii = null), (Ra = 0), (Mt & 6) !== 0))
        throw Error(o(331));
      var x = Mt;
      if (
        ((Mt |= 4),
        Fp(c.current),
        qp(c, c.current, g, a),
        (Mt = x),
        Ls(0, !1),
        Ee && typeof Ee.onPostCommitFiberRoot == "function")
      )
        try {
          Ee.onPostCommitFiberRoot(Wa, c);
        } catch {}
      return !0;
    } finally {
      (Q.p = l), (_.T = r), oy(t, n);
    }
  }
  function uy(t, n, a) {
    (n = ke(a, n)),
      (n = Fu(t.stateNode, n, 2)),
      (t = Kn(t, n, 2)),
      t !== null && ($a(t, 2), dn(t));
  }
  function _t(t, n, a) {
    if (t.tag === 3) uy(t, t, a);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          uy(n, t, a);
          break;
        } else if (n.tag === 1) {
          var r = n.stateNode;
          if (
            typeof n.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (ni === null || !ni.has(r)))
          ) {
            (t = ke(a, t)),
              (a = hp(2)),
              (r = Kn(n, a, 2)),
              r !== null && (mp(a, r, n, t), $a(r, 2), dn(r));
            break;
          }
        }
        n = n.return;
      }
  }
  function gc(t, n, a) {
    var r = t.pingCache;
    if (r === null) {
      r = t.pingCache = new xw();
      var l = new Set();
      r.set(n, l);
    } else (l = r.get(n)), l === void 0 && ((l = new Set()), r.set(n, l));
    l.has(a) ||
      ((oc = !0), l.add(a), (t = Aw.bind(null, t, n, a)), n.then(t, t));
  }
  function Aw(t, n, a) {
    var r = t.pingCache;
    r !== null && r.delete(n),
      (t.pingedLanes |= t.suspendedLanes & a),
      (t.warmLanes &= ~a),
      Vt === t &&
        (Tt & a) === a &&
        (Ht === 4 || (Ht === 3 && (Tt & 62914560) === Tt && 300 > on() - cc)
          ? (Mt & 2) === 0 && Ca(t, 0)
          : (lc |= a),
        Ea === Tt && (Ea = 0)),
      dn(t);
  }
  function cy(t, n) {
    n === 0 && (n = rh()), (t = ua(t, n)), t !== null && ($a(t, n), dn(t));
  }
  function Rw(t) {
    var n = t.memoizedState,
      a = 0;
    n !== null && (a = n.retryLane), cy(t, a);
  }
  function Cw(t, n) {
    var a = 0;
    switch (t.tag) {
      case 13:
        var r = t.stateNode,
          l = t.memoizedState;
        l !== null && (a = l.retryLane);
        break;
      case 19:
        r = t.stateNode;
        break;
      case 22:
        r = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    r !== null && r.delete(n), cy(t, a);
  }
  function Mw(t, n) {
    return ze(t, n);
  }
  var yo = null,
    Oa = null,
    vc = !1,
    go = !1,
    bc = !1,
    Ui = 0;
  function dn(t) {
    t !== Oa &&
      t.next === null &&
      (Oa === null ? (yo = Oa = t) : (Oa = Oa.next = t)),
      (go = !0),
      vc || ((vc = !0), Dw());
  }
  function Ls(t, n) {
    if (!bc && go) {
      bc = !0;
      do
        for (var a = !1, r = yo; r !== null; ) {
          if (t !== 0) {
            var l = r.pendingLanes;
            if (l === 0) var c = 0;
            else {
              var g = r.suspendedLanes,
                x = r.pingedLanes;
              (c = (1 << (31 - Ae(42 | t) + 1)) - 1),
                (c &= l & ~(g & ~x)),
                (c = c & 201326741 ? (c & 201326741) | 1 : c ? c | 2 : 0);
            }
            c !== 0 && ((a = !0), my(r, c));
          } else
            (c = Tt),
              (c = wr(
                r,
                r === Vt ? c : 0,
                r.cancelPendingCommit !== null || r.timeoutHandle !== -1
              )),
              (c & 3) === 0 || Ja(r, c) || ((a = !0), my(r, c));
          r = r.next;
        }
      while (a);
      bc = !1;
    }
  }
  function Ow() {
    fy();
  }
  function fy() {
    go = vc = !1;
    var t = 0;
    Ui !== 0 && (kw() && (t = Ui), (Ui = 0));
    for (var n = on(), a = null, r = yo; r !== null; ) {
      var l = r.next,
        c = dy(r, n);
      c === 0
        ? ((r.next = null),
          a === null ? (yo = l) : (a.next = l),
          l === null && (Oa = a))
        : ((a = r), (t !== 0 || (c & 3) !== 0) && (go = !0)),
        (r = l);
    }
    Ls(t);
  }
  function dy(t, n) {
    for (
      var a = t.suspendedLanes,
        r = t.pingedLanes,
        l = t.expirationTimes,
        c = t.pendingLanes & -62914561;
      0 < c;

    ) {
      var g = 31 - Ae(c),
        x = 1 << g,
        A = l[g];
      A === -1
        ? ((x & a) === 0 || (x & r) !== 0) && (l[g] = eS(x, n))
        : A <= n && (t.expiredLanes |= x),
        (c &= ~x);
    }
    if (
      ((n = Vt),
      (a = Tt),
      (a = wr(
        t,
        t === n ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      (r = t.callbackNode),
      a === 0 ||
        (t === n && (Ot === 2 || Ot === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        r !== null && r !== null && Bn(r),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((a & 3) === 0 || Ja(t, a)) {
      if (((n = a & -a), n === t.callbackPriority)) return n;
      switch ((r !== null && Bn(r), Vl(a))) {
        case 2:
        case 8:
          a = ih;
          break;
        case 32:
          a = br;
          break;
        case 268435456:
          a = ah;
          break;
        default:
          a = br;
      }
      return (
        (r = hy.bind(null, t)),
        (a = ze(a, r)),
        (t.callbackPriority = n),
        (t.callbackNode = a),
        n
      );
    }
    return (
      r !== null && r !== null && Bn(r),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function hy(t, n) {
    if (ae !== 0 && ae !== 5)
      return (t.callbackNode = null), (t.callbackPriority = 0), null;
    var a = t.callbackNode;
    if (po() && t.callbackNode !== a) return null;
    var r = Tt;
    return (
      (r = wr(
        t,
        t === Vt ? r : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      r === 0
        ? null
        : (Zp(t, r, n),
          dy(t, on()),
          t.callbackNode != null && t.callbackNode === a
            ? hy.bind(null, t)
            : null)
    );
  }
  function my(t, n) {
    if (po()) return null;
    Zp(t, n, !0);
  }
  function Dw() {
    Bw(function () {
      (Mt & 6) !== 0 ? ze(nh, Ow) : fy();
    });
  }
  function xc() {
    return Ui === 0 && (Ui = sh()), Ui;
  }
  function py(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
      ? t
      : Cr("" + t);
  }
  function yy(t, n) {
    var a = n.ownerDocument.createElement("input");
    return (
      (a.name = n.name),
      (a.value = n.value),
      t.id && a.setAttribute("form", t.id),
      n.parentNode.insertBefore(a, n),
      (t = new FormData(t)),
      a.parentNode.removeChild(a),
      t
    );
  }
  function Nw(t, n, a, r, l) {
    if (n === "submit" && a && a.stateNode === l) {
      var c = py((l[ye] || null).action),
        g = r.submitter;
      g &&
        ((n = (n = g[ye] || null)
          ? py(n.formAction)
          : g.getAttribute("formAction")),
        n !== null && ((c = n), (g = null)));
      var x = new Nr("action", "action", null, r, l);
      t.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (r.defaultPrevented) {
                if (Ui !== 0) {
                  var A = g ? yy(l, g) : new FormData(l);
                  Bu(
                    a,
                    { pending: !0, data: A, method: l.method, action: c },
                    null,
                    A
                  );
                }
              } else
                typeof c == "function" &&
                  (x.preventDefault(),
                  (A = g ? yy(l, g) : new FormData(l)),
                  Bu(
                    a,
                    { pending: !0, data: A, method: l.method, action: c },
                    c,
                    A
                  ));
            },
            currentTarget: l,
          },
        ],
      });
    }
  }
  for (var Sc = 0; Sc < su.length; Sc++) {
    var wc = su[Sc],
      jw = wc.toLowerCase(),
      _w = wc[0].toUpperCase() + wc.slice(1);
    Qe(jw, "on" + _w);
  }
  Qe(Zh, "onAnimationEnd"),
    Qe(Ih, "onAnimationIteration"),
    Qe(Wh, "onAnimationStart"),
    Qe("dblclick", "onDoubleClick"),
    Qe("focusin", "onFocus"),
    Qe("focusout", "onBlur"),
    Qe(IS, "onTransitionRun"),
    Qe(WS, "onTransitionStart"),
    Qe(JS, "onTransitionCancel"),
    Qe(Jh, "onTransitionEnd"),
    $i("onMouseEnter", ["mouseout", "mouseover"]),
    $i("onMouseLeave", ["mouseout", "mouseover"]),
    $i("onPointerEnter", ["pointerout", "pointerover"]),
    $i("onPointerLeave", ["pointerout", "pointerover"]),
    Ti(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    Ti(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    Ti("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Ti(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    Ti(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    Ti(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Ps =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    Vw = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Ps)
    );
  function gy(t, n) {
    n = (n & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var r = t[a],
        l = r.event;
      r = r.listeners;
      t: {
        var c = void 0;
        if (n)
          for (var g = r.length - 1; 0 <= g; g--) {
            var x = r[g],
              A = x.instance,
              L = x.currentTarget;
            if (((x = x.listener), A !== c && l.isPropagationStopped()))
              break t;
            (c = x), (l.currentTarget = L);
            try {
              c(l);
            } catch (q) {
              io(q);
            }
            (l.currentTarget = null), (c = A);
          }
        else
          for (g = 0; g < r.length; g++) {
            if (
              ((x = r[g]),
              (A = x.instance),
              (L = x.currentTarget),
              (x = x.listener),
              A !== c && l.isPropagationStopped())
            )
              break t;
            (c = x), (l.currentTarget = L);
            try {
              c(l);
            } catch (q) {
              io(q);
            }
            (l.currentTarget = null), (c = A);
          }
      }
    }
  }
  function St(t, n) {
    var a = n[zl];
    a === void 0 && (a = n[zl] = new Set());
    var r = t + "__bubble";
    a.has(r) || (vy(n, t, 2, !1), a.add(r));
  }
  function Tc(t, n, a) {
    var r = 0;
    n && (r |= 4), vy(a, t, r, n);
  }
  var vo = "_reactListening" + Math.random().toString(36).slice(2);
  function Ec(t) {
    if (!t[vo]) {
      (t[vo] = !0),
        fh.forEach(function (a) {
          a !== "selectionchange" && (Vw.has(a) || Tc(a, !1, t), Tc(a, !0, t));
        });
      var n = t.nodeType === 9 ? t : t.ownerDocument;
      n === null || n[vo] || ((n[vo] = !0), Tc("selectionchange", !1, n));
    }
  }
  function vy(t, n, a, r) {
    switch (qy(n)) {
      case 2:
        var l = oT;
        break;
      case 8:
        l = lT;
        break;
      default:
        l = kc;
    }
    (a = l.bind(null, n, a, t)),
      (l = void 0),
      !Xl ||
        (n !== "touchstart" && n !== "touchmove" && n !== "wheel") ||
        (l = !0),
      r
        ? l !== void 0
          ? t.addEventListener(n, a, { capture: !0, passive: l })
          : t.addEventListener(n, a, !0)
        : l !== void 0
        ? t.addEventListener(n, a, { passive: l })
        : t.addEventListener(n, a, !1);
  }
  function Ac(t, n, a, r, l) {
    var c = r;
    if ((n & 1) === 0 && (n & 2) === 0 && r !== null)
      t: for (;;) {
        if (r === null) return;
        var g = r.tag;
        if (g === 3 || g === 4) {
          var x = r.stateNode.containerInfo;
          if (x === l) break;
          if (g === 4)
            for (g = r.return; g !== null; ) {
              var A = g.tag;
              if ((A === 3 || A === 4) && g.stateNode.containerInfo === l)
                return;
              g = g.return;
            }
          for (; x !== null; ) {
            if (((g = Ii(x)), g === null)) return;
            if (((A = g.tag), A === 5 || A === 6 || A === 26 || A === 27)) {
              r = c = g;
              continue t;
            }
            x = x.parentNode;
          }
        }
        r = r.return;
      }
    Ah(function () {
      var L = c,
        q = Yl(a),
        X = [];
      t: {
        var P = $h.get(t);
        if (P !== void 0) {
          var k = Nr,
            mt = t;
          switch (t) {
            case "keypress":
              if (Or(a) === 0) break t;
            case "keydown":
            case "keyup":
              k = MS;
              break;
            case "focusin":
              (mt = "focus"), (k = Il);
              break;
            case "focusout":
              (mt = "blur"), (k = Il);
              break;
            case "beforeblur":
            case "afterblur":
              k = Il;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              k = Mh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              k = yS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              k = NS;
              break;
            case Zh:
            case Ih:
            case Wh:
              k = bS;
              break;
            case Jh:
              k = _S;
              break;
            case "scroll":
            case "scrollend":
              k = mS;
              break;
            case "wheel":
              k = zS;
              break;
            case "copy":
            case "cut":
            case "paste":
              k = SS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              k = Dh;
              break;
            case "toggle":
            case "beforetoggle":
              k = PS;
          }
          var lt = (n & 4) !== 0,
            jt = !lt && (t === "scroll" || t === "scrollend"),
            D = lt ? (P !== null ? P + "Capture" : null) : P;
          lt = [];
          for (var O = L, V; O !== null; ) {
            var Y = O;
            if (
              ((V = Y.stateNode),
              (Y = Y.tag),
              (Y !== 5 && Y !== 26 && Y !== 27) ||
                V === null ||
                D === null ||
                ((Y = ns(O, D)), Y != null && lt.push(ks(O, Y, V))),
              jt)
            )
              break;
            O = O.return;
          }
          0 < lt.length &&
            ((P = new k(P, mt, null, a, q)),
            X.push({ event: P, listeners: lt }));
        }
      }
      if ((n & 7) === 0) {
        t: {
          if (
            ((P = t === "mouseover" || t === "pointerover"),
            (k = t === "mouseout" || t === "pointerout"),
            P &&
              a !== Gl &&
              (mt = a.relatedTarget || a.fromElement) &&
              (Ii(mt) || mt[Zi]))
          )
            break t;
          if (
            (k || P) &&
            ((P =
              q.window === q
                ? q
                : (P = q.ownerDocument)
                ? P.defaultView || P.parentWindow
                : window),
            k
              ? ((mt = a.relatedTarget || a.toElement),
                (k = L),
                (mt = mt ? Ii(mt) : null),
                mt !== null &&
                  ((jt = f(mt)),
                  (lt = mt.tag),
                  mt !== jt || (lt !== 5 && lt !== 27 && lt !== 6)) &&
                  (mt = null))
              : ((k = null), (mt = L)),
            k !== mt)
          ) {
            if (
              ((lt = Mh),
              (Y = "onMouseLeave"),
              (D = "onMouseEnter"),
              (O = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((lt = Dh),
                (Y = "onPointerLeave"),
                (D = "onPointerEnter"),
                (O = "pointer")),
              (jt = k == null ? P : es(k)),
              (V = mt == null ? P : es(mt)),
              (P = new lt(Y, O + "leave", k, a, q)),
              (P.target = jt),
              (P.relatedTarget = V),
              (Y = null),
              Ii(q) === L &&
                ((lt = new lt(D, O + "enter", mt, a, q)),
                (lt.target = V),
                (lt.relatedTarget = jt),
                (Y = lt)),
              (jt = Y),
              k && mt)
            )
              e: {
                for (lt = k, D = mt, O = 0, V = lt; V; V = Da(V)) O++;
                for (V = 0, Y = D; Y; Y = Da(Y)) V++;
                for (; 0 < O - V; ) (lt = Da(lt)), O--;
                for (; 0 < V - O; ) (D = Da(D)), V--;
                for (; O--; ) {
                  if (lt === D || (D !== null && lt === D.alternate)) break e;
                  (lt = Da(lt)), (D = Da(D));
                }
                lt = null;
              }
            else lt = null;
            k !== null && by(X, P, k, lt, !1),
              mt !== null && jt !== null && by(X, jt, mt, lt, !0);
          }
        }
        t: {
          if (
            ((P = L ? es(L) : window),
            (k = P.nodeName && P.nodeName.toLowerCase()),
            k === "select" || (k === "input" && P.type === "file"))
          )
            var et = kh;
          else if (Lh(P))
            if (Uh) et = KS;
            else {
              et = FS;
              var bt = YS;
            }
          else
            (k = P.nodeName),
              !k ||
              k.toLowerCase() !== "input" ||
              (P.type !== "checkbox" && P.type !== "radio")
                ? L && ql(L.elementType) && (et = kh)
                : (et = XS);
          if (et && (et = et(t, L))) {
            Ph(X, et, a, q);
            break t;
          }
          bt && bt(t, P, L),
            t === "focusout" &&
              L &&
              P.type === "number" &&
              L.memoizedProps.value != null &&
              Hl(P, "number", P.value);
        }
        switch (((bt = L ? es(L) : window), t)) {
          case "focusin":
            (Lh(bt) || bt.contentEditable === "true") &&
              ((ra = bt), (nu = L), (cs = null));
            break;
          case "focusout":
            cs = nu = ra = null;
            break;
          case "mousedown":
            iu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (iu = !1), Kh(X, a, q);
            break;
          case "selectionchange":
            if (ZS) break;
          case "keydown":
          case "keyup":
            Kh(X, a, q);
        }
        var ot;
        if (Jl)
          t: {
            switch (t) {
              case "compositionstart":
                var dt = "onCompositionStart";
                break t;
              case "compositionend":
                dt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                dt = "onCompositionUpdate";
                break t;
            }
            dt = void 0;
          }
        else
          sa
            ? Vh(t, a) && (dt = "onCompositionEnd")
            : t === "keydown" &&
              a.keyCode === 229 &&
              (dt = "onCompositionStart");
        dt &&
          (Nh &&
            a.locale !== "ko" &&
            (sa || dt !== "onCompositionStart"
              ? dt === "onCompositionEnd" && sa && (ot = Rh())
              : ((Gn = q),
                (Kl = "value" in Gn ? Gn.value : Gn.textContent),
                (sa = !0))),
          (bt = bo(L, dt)),
          0 < bt.length &&
            ((dt = new Oh(dt, t, null, a, q)),
            X.push({ event: dt, listeners: bt }),
            ot
              ? (dt.data = ot)
              : ((ot = zh(a)), ot !== null && (dt.data = ot)))),
          (ot = US ? BS(t, a) : HS(t, a)) &&
            ((dt = bo(L, "onBeforeInput")),
            0 < dt.length &&
              ((bt = new Oh("onBeforeInput", "beforeinput", null, a, q)),
              X.push({ event: bt, listeners: dt }),
              (bt.data = ot))),
          Nw(X, t, L, a, q);
      }
      gy(X, n);
    });
  }
  function ks(t, n, a) {
    return { instance: t, listener: n, currentTarget: a };
  }
  function bo(t, n) {
    for (var a = n + "Capture", r = []; t !== null; ) {
      var l = t,
        c = l.stateNode;
      if (
        ((l = l.tag),
        (l !== 5 && l !== 26 && l !== 27) ||
          c === null ||
          ((l = ns(t, a)),
          l != null && r.unshift(ks(t, l, c)),
          (l = ns(t, n)),
          l != null && r.push(ks(t, l, c))),
        t.tag === 3)
      )
        return r;
      t = t.return;
    }
    return [];
  }
  function Da(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function by(t, n, a, r, l) {
    for (var c = n._reactName, g = []; a !== null && a !== r; ) {
      var x = a,
        A = x.alternate,
        L = x.stateNode;
      if (((x = x.tag), A !== null && A === r)) break;
      (x !== 5 && x !== 26 && x !== 27) ||
        L === null ||
        ((A = L),
        l
          ? ((L = ns(a, c)), L != null && g.unshift(ks(a, L, A)))
          : l || ((L = ns(a, c)), L != null && g.push(ks(a, L, A)))),
        (a = a.return);
    }
    g.length !== 0 && t.push({ event: n, listeners: g });
  }
  var zw = /\r\n?/g,
    Lw = /\u0000|\uFFFD/g;
  function xy(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        zw,
        `
`
      )
      .replace(Lw, "");
  }
  function Sy(t, n) {
    return (n = xy(n)), xy(t) === n;
  }
  function xo() {}
  function Nt(t, n, a, r, l, c) {
    switch (a) {
      case "children":
        typeof r == "string"
          ? n === "body" || (n === "textarea" && r === "") || na(t, r)
          : (typeof r == "number" || typeof r == "bigint") &&
            n !== "body" &&
            na(t, "" + r);
        break;
      case "className":
        Er(t, "class", r);
        break;
      case "tabIndex":
        Er(t, "tabindex", r);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Er(t, a, r);
        break;
      case "style":
        Th(t, r, c);
        break;
      case "data":
        if (n !== "object") {
          Er(t, "data", r);
          break;
        }
      case "src":
      case "href":
        if (r === "" && (n !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (
          r == null ||
          typeof r == "function" ||
          typeof r == "symbol" ||
          typeof r == "boolean"
        ) {
          t.removeAttribute(a);
          break;
        }
        (r = Cr("" + r)), t.setAttribute(a, r);
        break;
      case "action":
      case "formAction":
        if (typeof r == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" &&
            (a === "formAction"
              ? (n !== "input" && Nt(t, n, "name", l.name, l, null),
                Nt(t, n, "formEncType", l.formEncType, l, null),
                Nt(t, n, "formMethod", l.formMethod, l, null),
                Nt(t, n, "formTarget", l.formTarget, l, null))
              : (Nt(t, n, "encType", l.encType, l, null),
                Nt(t, n, "method", l.method, l, null),
                Nt(t, n, "target", l.target, l, null)));
        if (r == null || typeof r == "symbol" || typeof r == "boolean") {
          t.removeAttribute(a);
          break;
        }
        (r = Cr("" + r)), t.setAttribute(a, r);
        break;
      case "onClick":
        r != null && (t.onclick = xo);
        break;
      case "onScroll":
        r != null && St("scroll", t);
        break;
      case "onScrollEnd":
        r != null && St("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r)) throw Error(o(61));
          if (((a = r.__html), a != null)) {
            if (l.children != null) throw Error(o(60));
            t.innerHTML = a;
          }
        }
        break;
      case "multiple":
        t.multiple = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "muted":
        t.muted = r && typeof r != "function" && typeof r != "symbol";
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
        if (
          r == null ||
          typeof r == "function" ||
          typeof r == "boolean" ||
          typeof r == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        (a = Cr("" + r)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        r != null && typeof r != "function" && typeof r != "symbol"
          ? t.setAttribute(a, "" + r)
          : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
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
        r && typeof r != "function" && typeof r != "symbol"
          ? t.setAttribute(a, "")
          : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        r === !0
          ? t.setAttribute(a, "")
          : r !== !1 &&
            r != null &&
            typeof r != "function" &&
            typeof r != "symbol"
          ? t.setAttribute(a, r)
          : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        r != null &&
        typeof r != "function" &&
        typeof r != "symbol" &&
        !isNaN(r) &&
        1 <= r
          ? t.setAttribute(a, r)
          : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r)
          ? t.removeAttribute(a)
          : t.setAttribute(a, r);
        break;
      case "popover":
        St("beforetoggle", t), St("toggle", t), Tr(t, "popover", r);
        break;
      case "xlinkActuate":
        bn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
        break;
      case "xlinkArcrole":
        bn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
        break;
      case "xlinkRole":
        bn(t, "http://www.w3.org/1999/xlink", "xlink:role", r);
        break;
      case "xlinkShow":
        bn(t, "http://www.w3.org/1999/xlink", "xlink:show", r);
        break;
      case "xlinkTitle":
        bn(t, "http://www.w3.org/1999/xlink", "xlink:title", r);
        break;
      case "xlinkType":
        bn(t, "http://www.w3.org/1999/xlink", "xlink:type", r);
        break;
      case "xmlBase":
        bn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
        break;
      case "xmlLang":
        bn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
        break;
      case "xmlSpace":
        bn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
        break;
      case "is":
        Tr(t, "is", r);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = dS.get(a) || a), Tr(t, a, r));
    }
  }
  function Rc(t, n, a, r, l, c) {
    switch (a) {
      case "style":
        Th(t, r, c);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r)) throw Error(o(61));
          if (((a = r.__html), a != null)) {
            if (l.children != null) throw Error(o(60));
            t.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof r == "string"
          ? na(t, r)
          : (typeof r == "number" || typeof r == "bigint") && na(t, "" + r);
        break;
      case "onScroll":
        r != null && St("scroll", t);
        break;
      case "onScrollEnd":
        r != null && St("scrollend", t);
        break;
      case "onClick":
        r != null && (t.onclick = xo);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!dh.hasOwnProperty(a))
          t: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((l = a.endsWith("Capture")),
              (n = a.slice(2, l ? a.length - 7 : void 0)),
              (c = t[ye] || null),
              (c = c != null ? c[a] : null),
              typeof c == "function" && t.removeEventListener(n, c, l),
              typeof r == "function")
            ) {
              typeof c != "function" &&
                c !== null &&
                (a in t
                  ? (t[a] = null)
                  : t.hasAttribute(a) && t.removeAttribute(a)),
                t.addEventListener(n, r, l);
              break t;
            }
            a in t
              ? (t[a] = r)
              : r === !0
              ? t.setAttribute(a, "")
              : Tr(t, a, r);
          }
    }
  }
  function se(t, n, a) {
    switch (n) {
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
        St("error", t), St("load", t);
        var r = !1,
          l = !1,
          c;
        for (c in a)
          if (a.hasOwnProperty(c)) {
            var g = a[c];
            if (g != null)
              switch (c) {
                case "src":
                  r = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, n));
                default:
                  Nt(t, n, c, g, a, null);
              }
          }
        l && Nt(t, n, "srcSet", a.srcSet, a, null),
          r && Nt(t, n, "src", a.src, a, null);
        return;
      case "input":
        St("invalid", t);
        var x = (c = g = l = null),
          A = null,
          L = null;
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var q = a[r];
            if (q != null)
              switch (r) {
                case "name":
                  l = q;
                  break;
                case "type":
                  g = q;
                  break;
                case "checked":
                  A = q;
                  break;
                case "defaultChecked":
                  L = q;
                  break;
                case "value":
                  c = q;
                  break;
                case "defaultValue":
                  x = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null) throw Error(o(137, n));
                  break;
                default:
                  Nt(t, n, r, q, a, null);
              }
          }
        bh(t, c, x, A, L, g, l, !1), Ar(t);
        return;
      case "select":
        St("invalid", t), (r = g = c = null);
        for (l in a)
          if (a.hasOwnProperty(l) && ((x = a[l]), x != null))
            switch (l) {
              case "value":
                c = x;
                break;
              case "defaultValue":
                g = x;
                break;
              case "multiple":
                r = x;
              default:
                Nt(t, n, l, x, a, null);
            }
        (n = c),
          (a = g),
          (t.multiple = !!r),
          n != null ? ea(t, !!r, n, !1) : a != null && ea(t, !!r, a, !0);
        return;
      case "textarea":
        St("invalid", t), (c = l = r = null);
        for (g in a)
          if (a.hasOwnProperty(g) && ((x = a[g]), x != null))
            switch (g) {
              case "value":
                r = x;
                break;
              case "defaultValue":
                l = x;
                break;
              case "children":
                c = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(o(91));
                break;
              default:
                Nt(t, n, g, x, a, null);
            }
        Sh(t, r, l, c), Ar(t);
        return;
      case "option":
        for (A in a)
          a.hasOwnProperty(A) &&
            ((r = a[A]), r != null) &&
            (A === "selected"
              ? (t.selected =
                  r && typeof r != "function" && typeof r != "symbol")
              : Nt(t, n, A, r, a, null));
        return;
      case "dialog":
        St("beforetoggle", t), St("toggle", t), St("cancel", t), St("close", t);
        break;
      case "iframe":
      case "object":
        St("load", t);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Ps.length; r++) St(Ps[r], t);
        break;
      case "image":
        St("error", t), St("load", t);
        break;
      case "details":
        St("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        St("error", t), St("load", t);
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
        for (L in a)
          if (a.hasOwnProperty(L) && ((r = a[L]), r != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, n));
              default:
                Nt(t, n, L, r, a, null);
            }
        return;
      default:
        if (ql(n)) {
          for (q in a)
            a.hasOwnProperty(q) &&
              ((r = a[q]), r !== void 0 && Rc(t, n, q, r, a, void 0));
          return;
        }
    }
    for (x in a)
      a.hasOwnProperty(x) && ((r = a[x]), r != null && Nt(t, n, x, r, a, null));
  }
  function Pw(t, n, a, r) {
    switch (n) {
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
        var l = null,
          c = null,
          g = null,
          x = null,
          A = null,
          L = null,
          q = null;
        for (k in a) {
          var X = a[k];
          if (a.hasOwnProperty(k) && X != null)
            switch (k) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                A = X;
              default:
                r.hasOwnProperty(k) || Nt(t, n, k, null, r, X);
            }
        }
        for (var P in r) {
          var k = r[P];
          if (((X = a[P]), r.hasOwnProperty(P) && (k != null || X != null)))
            switch (P) {
              case "type":
                c = k;
                break;
              case "name":
                l = k;
                break;
              case "checked":
                L = k;
                break;
              case "defaultChecked":
                q = k;
                break;
              case "value":
                g = k;
                break;
              case "defaultValue":
                x = k;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (k != null) throw Error(o(137, n));
                break;
              default:
                k !== X && Nt(t, n, P, k, r, X);
            }
        }
        Bl(t, g, x, A, L, q, c, l);
        return;
      case "select":
        k = g = x = P = null;
        for (c in a)
          if (((A = a[c]), a.hasOwnProperty(c) && A != null))
            switch (c) {
              case "value":
                break;
              case "multiple":
                k = A;
              default:
                r.hasOwnProperty(c) || Nt(t, n, c, null, r, A);
            }
        for (l in r)
          if (
            ((c = r[l]),
            (A = a[l]),
            r.hasOwnProperty(l) && (c != null || A != null))
          )
            switch (l) {
              case "value":
                P = c;
                break;
              case "defaultValue":
                x = c;
                break;
              case "multiple":
                g = c;
              default:
                c !== A && Nt(t, n, l, c, r, A);
            }
        (n = x),
          (a = g),
          (r = k),
          P != null
            ? ea(t, !!a, P, !1)
            : !!r != !!a &&
              (n != null ? ea(t, !!a, n, !0) : ea(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        k = P = null;
        for (x in a)
          if (
            ((l = a[x]),
            a.hasOwnProperty(x) && l != null && !r.hasOwnProperty(x))
          )
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(t, n, x, null, r, l);
            }
        for (g in r)
          if (
            ((l = r[g]),
            (c = a[g]),
            r.hasOwnProperty(g) && (l != null || c != null))
          )
            switch (g) {
              case "value":
                P = l;
                break;
              case "defaultValue":
                k = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(o(91));
                break;
              default:
                l !== c && Nt(t, n, g, l, r, c);
            }
        xh(t, P, k);
        return;
      case "option":
        for (var mt in a)
          (P = a[mt]),
            a.hasOwnProperty(mt) &&
              P != null &&
              !r.hasOwnProperty(mt) &&
              (mt === "selected"
                ? (t.selected = !1)
                : Nt(t, n, mt, null, r, P));
        for (A in r)
          (P = r[A]),
            (k = a[A]),
            r.hasOwnProperty(A) &&
              P !== k &&
              (P != null || k != null) &&
              (A === "selected"
                ? (t.selected =
                    P && typeof P != "function" && typeof P != "symbol")
                : Nt(t, n, A, P, r, k));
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
        for (var lt in a)
          (P = a[lt]),
            a.hasOwnProperty(lt) &&
              P != null &&
              !r.hasOwnProperty(lt) &&
              Nt(t, n, lt, null, r, P);
        for (L in r)
          if (
            ((P = r[L]),
            (k = a[L]),
            r.hasOwnProperty(L) && P !== k && (P != null || k != null))
          )
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null) throw Error(o(137, n));
                break;
              default:
                Nt(t, n, L, P, r, k);
            }
        return;
      default:
        if (ql(n)) {
          for (var jt in a)
            (P = a[jt]),
              a.hasOwnProperty(jt) &&
                P !== void 0 &&
                !r.hasOwnProperty(jt) &&
                Rc(t, n, jt, void 0, r, P);
          for (q in r)
            (P = r[q]),
              (k = a[q]),
              !r.hasOwnProperty(q) ||
                P === k ||
                (P === void 0 && k === void 0) ||
                Rc(t, n, q, P, r, k);
          return;
        }
    }
    for (var D in a)
      (P = a[D]),
        a.hasOwnProperty(D) &&
          P != null &&
          !r.hasOwnProperty(D) &&
          Nt(t, n, D, null, r, P);
    for (X in r)
      (P = r[X]),
        (k = a[X]),
        !r.hasOwnProperty(X) ||
          P === k ||
          (P == null && k == null) ||
          Nt(t, n, X, P, r, k);
  }
  var Cc = null,
    Mc = null;
  function So(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function wy(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ty(t, n) {
    if (t === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && n === "foreignObject" ? 0 : t;
  }
  function Oc(t, n) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof n.children == "string" ||
      typeof n.children == "number" ||
      typeof n.children == "bigint" ||
      (typeof n.dangerouslySetInnerHTML == "object" &&
        n.dangerouslySetInnerHTML !== null &&
        n.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Dc = null;
  function kw() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Dc
        ? !1
        : ((Dc = t), !0)
      : ((Dc = null), !1);
  }
  var Ey = typeof setTimeout == "function" ? setTimeout : void 0,
    Uw = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Ay = typeof Promise == "function" ? Promise : void 0,
    Bw =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Ay < "u"
        ? function (t) {
            return Ay.resolve(null).then(t).catch(Hw);
          }
        : Ey;
  function Hw(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function si(t) {
    return t === "head";
  }
  function Ry(t, n) {
    var a = n,
      r = 0,
      l = 0;
    do {
      var c = a.nextSibling;
      if ((t.removeChild(a), c && c.nodeType === 8))
        if (((a = c.data), a === "/$")) {
          if (0 < r && 8 > r) {
            a = r;
            var g = t.ownerDocument;
            if ((a & 1 && Us(g.documentElement), a & 2 && Us(g.body), a & 4))
              for (a = g.head, Us(a), g = a.firstChild; g; ) {
                var x = g.nextSibling,
                  A = g.nodeName;
                g[ts] ||
                  A === "SCRIPT" ||
                  A === "STYLE" ||
                  (A === "LINK" && g.rel.toLowerCase() === "stylesheet") ||
                  a.removeChild(g),
                  (g = x);
              }
          }
          if (l === 0) {
            t.removeChild(c), Ks(n);
            return;
          }
          l--;
        } else
          a === "$" || a === "$?" || a === "$!"
            ? l++
            : (r = a.charCodeAt(0) - 48);
      else r = 0;
      a = c;
    } while (a);
    Ks(n);
  }
  function Nc(t) {
    var n = t.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var a = n;
      switch (((n = n.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Nc(a), Ll(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function qw(t, n, a, r) {
    for (; t.nodeType === 1; ) {
      var l = a;
      if (t.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!r && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (r) {
        if (!t[ts])
          switch (n) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((c = t.getAttribute("rel")),
                c === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                c !== l.rel ||
                t.getAttribute("href") !==
                  (l.href == null || l.href === "" ? null : l.href) ||
                t.getAttribute("crossorigin") !==
                  (l.crossOrigin == null ? null : l.crossOrigin) ||
                t.getAttribute("title") !== (l.title == null ? null : l.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((c = t.getAttribute("src")),
                (c !== (l.src == null ? null : l.src) ||
                  t.getAttribute("type") !== (l.type == null ? null : l.type) ||
                  t.getAttribute("crossorigin") !==
                    (l.crossOrigin == null ? null : l.crossOrigin)) &&
                  c &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (n === "input" && t.type === "hidden") {
        var c = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && t.getAttribute("name") === c) return t;
      } else return t;
      if (((t = Ie(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Gw(t, n, a) {
    if (n === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !a) ||
        ((t = Ie(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function jc(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState === "complete")
    );
  }
  function Yw(t, n) {
    var a = t.ownerDocument;
    if (t.data !== "$?" || a.readyState === "complete") n();
    else {
      var r = function () {
        n(), a.removeEventListener("DOMContentLoaded", r);
      };
      a.addEventListener("DOMContentLoaded", r), (t._reactRetry = r);
    }
  }
  function Ie(t) {
    for (; t != null; t = t.nextSibling) {
      var n = t.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (
          ((n = t.data),
          n === "$" || n === "$!" || n === "$?" || n === "F!" || n === "F")
        )
          break;
        if (n === "/$") return null;
      }
    }
    return t;
  }
  var _c = null;
  function Cy(t) {
    t = t.previousSibling;
    for (var n = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (n === 0) return t;
          n--;
        } else a === "/$" && n++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function My(t, n, a) {
    switch (((n = So(a)), t)) {
      case "html":
        if (((t = n.documentElement), !t)) throw Error(o(452));
        return t;
      case "head":
        if (((t = n.head), !t)) throw Error(o(453));
        return t;
      case "body":
        if (((t = n.body), !t)) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function Us(t) {
    for (var n = t.attributes; n.length; ) t.removeAttributeNode(n[0]);
    Ll(t);
  }
  var Ye = new Map(),
    Oy = new Set();
  function wo(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
      ? t
      : t.ownerDocument;
  }
  var _n = Q.d;
  Q.d = { f: Fw, r: Xw, D: Kw, C: Qw, L: Zw, m: Iw, X: Jw, S: Ww, M: $w };
  function Fw() {
    var t = _n.f(),
      n = ho();
    return t || n;
  }
  function Xw(t) {
    var n = Wi(t);
    n !== null && n.tag === 5 && n.type === "form" ? Zm(n) : _n.r(t);
  }
  var Na = typeof document > "u" ? null : document;
  function Dy(t, n, a) {
    var r = Na;
    if (r && typeof n == "string" && n) {
      var l = Pe(n);
      (l = 'link[rel="' + t + '"][href="' + l + '"]'),
        typeof a == "string" && (l += '[crossorigin="' + a + '"]'),
        Oy.has(l) ||
          (Oy.add(l),
          (t = { rel: t, crossOrigin: a, href: n }),
          r.querySelector(l) === null &&
            ((n = r.createElement("link")),
            se(n, "link", t),
            $t(n),
            r.head.appendChild(n)));
    }
  }
  function Kw(t) {
    _n.D(t), Dy("dns-prefetch", t, null);
  }
  function Qw(t, n) {
    _n.C(t, n), Dy("preconnect", t, n);
  }
  function Zw(t, n, a) {
    _n.L(t, n, a);
    var r = Na;
    if (r && t && n) {
      var l = 'link[rel="preload"][as="' + Pe(n) + '"]';
      n === "image" && a && a.imageSrcSet
        ? ((l += '[imagesrcset="' + Pe(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (l += '[imagesizes="' + Pe(a.imageSizes) + '"]'))
        : (l += '[href="' + Pe(t) + '"]');
      var c = l;
      switch (n) {
        case "style":
          c = ja(t);
          break;
        case "script":
          c = _a(t);
      }
      Ye.has(c) ||
        ((t = y(
          {
            rel: "preload",
            href: n === "image" && a && a.imageSrcSet ? void 0 : t,
            as: n,
          },
          a
        )),
        Ye.set(c, t),
        r.querySelector(l) !== null ||
          (n === "style" && r.querySelector(Bs(c))) ||
          (n === "script" && r.querySelector(Hs(c))) ||
          ((n = r.createElement("link")),
          se(n, "link", t),
          $t(n),
          r.head.appendChild(n)));
    }
  }
  function Iw(t, n) {
    _n.m(t, n);
    var a = Na;
    if (a && t) {
      var r = n && typeof n.as == "string" ? n.as : "script",
        l =
          'link[rel="modulepreload"][as="' + Pe(r) + '"][href="' + Pe(t) + '"]',
        c = l;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = _a(t);
      }
      if (
        !Ye.has(c) &&
        ((t = y({ rel: "modulepreload", href: t }, n)),
        Ye.set(c, t),
        a.querySelector(l) === null)
      ) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Hs(c))) return;
        }
        (r = a.createElement("link")),
          se(r, "link", t),
          $t(r),
          a.head.appendChild(r);
      }
    }
  }
  function Ww(t, n, a) {
    _n.S(t, n, a);
    var r = Na;
    if (r && t) {
      var l = Ji(r).hoistableStyles,
        c = ja(t);
      n = n || "default";
      var g = l.get(c);
      if (!g) {
        var x = { loading: 0, preload: null };
        if ((g = r.querySelector(Bs(c)))) x.loading = 5;
        else {
          (t = y({ rel: "stylesheet", href: t, "data-precedence": n }, a)),
            (a = Ye.get(c)) && Vc(t, a);
          var A = (g = r.createElement("link"));
          $t(A),
            se(A, "link", t),
            (A._p = new Promise(function (L, q) {
              (A.onload = L), (A.onerror = q);
            })),
            A.addEventListener("load", function () {
              x.loading |= 1;
            }),
            A.addEventListener("error", function () {
              x.loading |= 2;
            }),
            (x.loading |= 4),
            To(g, n, r);
        }
        (g = { type: "stylesheet", instance: g, count: 1, state: x }),
          l.set(c, g);
      }
    }
  }
  function Jw(t, n) {
    _n.X(t, n);
    var a = Na;
    if (a && t) {
      var r = Ji(a).hoistableScripts,
        l = _a(t),
        c = r.get(l);
      c ||
        ((c = a.querySelector(Hs(l))),
        c ||
          ((t = y({ src: t, async: !0 }, n)),
          (n = Ye.get(l)) && zc(t, n),
          (c = a.createElement("script")),
          $t(c),
          se(c, "link", t),
          a.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        r.set(l, c));
    }
  }
  function $w(t, n) {
    _n.M(t, n);
    var a = Na;
    if (a && t) {
      var r = Ji(a).hoistableScripts,
        l = _a(t),
        c = r.get(l);
      c ||
        ((c = a.querySelector(Hs(l))),
        c ||
          ((t = y({ src: t, async: !0, type: "module" }, n)),
          (n = Ye.get(l)) && zc(t, n),
          (c = a.createElement("script")),
          $t(c),
          se(c, "link", t),
          a.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        r.set(l, c));
    }
  }
  function Ny(t, n, a, r) {
    var l = (l = st.current) ? wo(l) : null;
    if (!l) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((n = ja(a.href)),
            (a = Ji(l).hoistableStyles),
            (r = a.get(n)),
            r ||
              ((r = { type: "style", instance: null, count: 0, state: null }),
              a.set(n, r)),
            r)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          t = ja(a.href);
          var c = Ji(l).hoistableStyles,
            g = c.get(t);
          if (
            (g ||
              ((l = l.ownerDocument || l),
              (g = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              c.set(t, g),
              (c = l.querySelector(Bs(t))) &&
                !c._p &&
                ((g.instance = c), (g.state.loading = 5)),
              Ye.has(t) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                Ye.set(t, a),
                c || tT(l, t, a, g.state))),
            n && r === null)
          )
            throw Error(o(528, ""));
          return g;
        }
        if (n && r !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (n = a.async),
          (a = a.src),
          typeof a == "string" &&
          n &&
          typeof n != "function" &&
          typeof n != "symbol"
            ? ((n = _a(a)),
              (a = Ji(l).hoistableScripts),
              (r = a.get(n)),
              r ||
                ((r = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(n, r)),
              r)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, t));
    }
  }
  function ja(t) {
    return 'href="' + Pe(t) + '"';
  }
  function Bs(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function jy(t) {
    return y({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function tT(t, n, a, r) {
    t.querySelector('link[rel="preload"][as="style"][' + n + "]")
      ? (r.loading = 1)
      : ((n = t.createElement("link")),
        (r.preload = n),
        n.addEventListener("load", function () {
          return (r.loading |= 1);
        }),
        n.addEventListener("error", function () {
          return (r.loading |= 2);
        }),
        se(n, "link", a),
        $t(n),
        t.head.appendChild(n));
  }
  function _a(t) {
    return '[src="' + Pe(t) + '"]';
  }
  function Hs(t) {
    return "script[async]" + t;
  }
  function _y(t, n, a) {
    if ((n.count++, n.instance === null))
      switch (n.type) {
        case "style":
          var r = t.querySelector('style[data-href~="' + Pe(a.href) + '"]');
          if (r) return (n.instance = r), $t(r), r;
          var l = y({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (r = (t.ownerDocument || t).createElement("style")),
            $t(r),
            se(r, "style", l),
            To(r, a.precedence, t),
            (n.instance = r)
          );
        case "stylesheet":
          l = ja(a.href);
          var c = t.querySelector(Bs(l));
          if (c) return (n.state.loading |= 4), (n.instance = c), $t(c), c;
          (r = jy(a)),
            (l = Ye.get(l)) && Vc(r, l),
            (c = (t.ownerDocument || t).createElement("link")),
            $t(c);
          var g = c;
          return (
            (g._p = new Promise(function (x, A) {
              (g.onload = x), (g.onerror = A);
            })),
            se(c, "link", r),
            (n.state.loading |= 4),
            To(c, a.precedence, t),
            (n.instance = c)
          );
        case "script":
          return (
            (c = _a(a.src)),
            (l = t.querySelector(Hs(c)))
              ? ((n.instance = l), $t(l), l)
              : ((r = a),
                (l = Ye.get(c)) && ((r = y({}, a)), zc(r, l)),
                (t = t.ownerDocument || t),
                (l = t.createElement("script")),
                $t(l),
                se(l, "link", r),
                t.head.appendChild(l),
                (n.instance = l))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, n.type));
      }
    else
      n.type === "stylesheet" &&
        (n.state.loading & 4) === 0 &&
        ((r = n.instance), (n.state.loading |= 4), To(r, a.precedence, t));
    return n.instance;
  }
  function To(t, n, a) {
    for (
      var r = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        l = r.length ? r[r.length - 1] : null,
        c = l,
        g = 0;
      g < r.length;
      g++
    ) {
      var x = r[g];
      if (x.dataset.precedence === n) c = x;
      else if (c !== l) break;
    }
    c
      ? c.parentNode.insertBefore(t, c.nextSibling)
      : ((n = a.nodeType === 9 ? a.head : a), n.insertBefore(t, n.firstChild));
  }
  function Vc(t, n) {
    t.crossOrigin == null && (t.crossOrigin = n.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy),
      t.title == null && (t.title = n.title);
  }
  function zc(t, n) {
    t.crossOrigin == null && (t.crossOrigin = n.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy),
      t.integrity == null && (t.integrity = n.integrity);
  }
  var Eo = null;
  function Vy(t, n, a) {
    if (Eo === null) {
      var r = new Map(),
        l = (Eo = new Map());
      l.set(a, r);
    } else (l = Eo), (r = l.get(a)), r || ((r = new Map()), l.set(a, r));
    if (r.has(t)) return r;
    for (
      r.set(t, null), a = a.getElementsByTagName(t), l = 0;
      l < a.length;
      l++
    ) {
      var c = a[l];
      if (
        !(
          c[ts] ||
          c[oe] ||
          (t === "link" && c.getAttribute("rel") === "stylesheet")
        ) &&
        c.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var g = c.getAttribute(n) || "";
        g = t + g;
        var x = r.get(g);
        x ? x.push(c) : r.set(g, [c]);
      }
    }
    return r;
  }
  function zy(t, n, a) {
    (t = t.ownerDocument || t),
      t.head.insertBefore(
        a,
        n === "title" ? t.querySelector("head > title") : null
      );
  }
  function eT(t, n, a) {
    if (a === 1 || n.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof n.precedence != "string" ||
          typeof n.href != "string" ||
          n.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof n.rel != "string" ||
          typeof n.href != "string" ||
          n.href === "" ||
          n.onLoad ||
          n.onError
        )
          break;
        return n.rel === "stylesheet"
          ? ((t = n.disabled), typeof n.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          n.async &&
          typeof n.async != "function" &&
          typeof n.async != "symbol" &&
          !n.onLoad &&
          !n.onError &&
          n.src &&
          typeof n.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Ly(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var qs = null;
  function nT() {}
  function iT(t, n, a) {
    if (qs === null) throw Error(o(475));
    var r = qs;
    if (
      n.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var l = ja(a.href),
          c = t.querySelector(Bs(l));
        if (c) {
          (t = c._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (r.count++, (r = Ao.bind(r)), t.then(r, r)),
            (n.state.loading |= 4),
            (n.instance = c),
            $t(c);
          return;
        }
        (c = t.ownerDocument || t),
          (a = jy(a)),
          (l = Ye.get(l)) && Vc(a, l),
          (c = c.createElement("link")),
          $t(c);
        var g = c;
        (g._p = new Promise(function (x, A) {
          (g.onload = x), (g.onerror = A);
        })),
          se(c, "link", a),
          (n.instance = c);
      }
      r.stylesheets === null && (r.stylesheets = new Map()),
        r.stylesheets.set(n, t),
        (t = n.state.preload) &&
          (n.state.loading & 3) === 0 &&
          (r.count++,
          (n = Ao.bind(r)),
          t.addEventListener("load", n),
          t.addEventListener("error", n));
    }
  }
  function aT() {
    if (qs === null) throw Error(o(475));
    var t = qs;
    return (
      t.stylesheets && t.count === 0 && Lc(t, t.stylesheets),
      0 < t.count
        ? function (n) {
            var a = setTimeout(function () {
              if ((t.stylesheets && Lc(t, t.stylesheets), t.unsuspend)) {
                var r = t.unsuspend;
                (t.unsuspend = null), r();
              }
            }, 6e4);
            return (
              (t.unsuspend = n),
              function () {
                (t.unsuspend = null), clearTimeout(a);
              }
            );
          }
        : null
    );
  }
  function Ao() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) Lc(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        (this.unsuspend = null), t();
      }
    }
  }
  var Ro = null;
  function Lc(t, n) {
    (t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Ro = new Map()),
        n.forEach(sT, t),
        (Ro = null),
        Ao.call(t));
  }
  function sT(t, n) {
    if (!(n.state.loading & 4)) {
      var a = Ro.get(t);
      if (a) var r = a.get(null);
      else {
        (a = new Map()), Ro.set(t, a);
        for (
          var l = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            c = 0;
          c < l.length;
          c++
        ) {
          var g = l[c];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") &&
            (a.set(g.dataset.precedence, g), (r = g));
        }
        r && a.set(null, r);
      }
      (l = n.instance),
        (g = l.getAttribute("data-precedence")),
        (c = a.get(g) || r),
        c === r && a.set(null, l),
        a.set(g, l),
        this.count++,
        (r = Ao.bind(this)),
        l.addEventListener("load", r),
        l.addEventListener("error", r),
        c
          ? c.parentNode.insertBefore(l, c.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(l, t.firstChild)),
        (n.state.loading |= 4);
    }
  }
  var Gs = {
    $$typeof: j,
    Provider: null,
    Consumer: null,
    _currentValue: F,
    _currentValue2: F,
    _threadCount: 0,
  };
  function rT(t, n, a, r, l, c, g, x) {
    (this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = jl(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = jl(0)),
      (this.hiddenUpdates = jl(null)),
      (this.identifierPrefix = r),
      (this.onUncaughtError = l),
      (this.onCaughtError = c),
      (this.onRecoverableError = g),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = x),
      (this.incompleteTransitions = new Map());
  }
  function Py(t, n, a, r, l, c, g, x, A, L, q, X) {
    return (
      (t = new rT(t, n, a, g, x, A, L, X)),
      (n = 1),
      c === !0 && (n |= 24),
      (c = Ce(3, null, null, n)),
      (t.current = c),
      (c.stateNode = t),
      (n = gu()),
      n.refCount++,
      (t.pooledCache = n),
      n.refCount++,
      (c.memoizedState = { element: r, isDehydrated: a, cache: n }),
      Su(c),
      t
    );
  }
  function ky(t) {
    return t ? ((t = ca), t) : ca;
  }
  function Uy(t, n, a, r, l, c) {
    (l = ky(l)),
      r.context === null ? (r.context = l) : (r.pendingContext = l),
      (r = Xn(n)),
      (r.payload = { element: a }),
      (c = c === void 0 ? null : c),
      c !== null && (r.callback = c),
      (a = Kn(t, r, n)),
      a !== null && (je(a, t, n), bs(a, t, n));
  }
  function By(t, n) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < n ? a : n;
    }
  }
  function Pc(t, n) {
    By(t, n), (t = t.alternate) && By(t, n);
  }
  function Hy(t) {
    if (t.tag === 13) {
      var n = ua(t, 67108864);
      n !== null && je(n, t, 67108864), Pc(t, 67108864);
    }
  }
  var Co = !0;
  function oT(t, n, a, r) {
    var l = _.T;
    _.T = null;
    var c = Q.p;
    try {
      (Q.p = 2), kc(t, n, a, r);
    } finally {
      (Q.p = c), (_.T = l);
    }
  }
  function lT(t, n, a, r) {
    var l = _.T;
    _.T = null;
    var c = Q.p;
    try {
      (Q.p = 8), kc(t, n, a, r);
    } finally {
      (Q.p = c), (_.T = l);
    }
  }
  function kc(t, n, a, r) {
    if (Co) {
      var l = Uc(r);
      if (l === null) Ac(t, n, r, Mo, a), Gy(t, r);
      else if (cT(l, t, n, a, r)) r.stopPropagation();
      else if ((Gy(t, r), n & 4 && -1 < uT.indexOf(t))) {
        for (; l !== null; ) {
          var c = Wi(l);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (((c = c.stateNode), c.current.memoizedState.isDehydrated)) {
                  var g = wi(c.pendingLanes);
                  if (g !== 0) {
                    var x = c;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; g; ) {
                      var A = 1 << (31 - Ae(g));
                      (x.entanglements[1] |= A), (g &= ~A);
                    }
                    dn(c), (Mt & 6) === 0 && ((co = on() + 500), Ls(0));
                  }
                }
                break;
              case 13:
                (x = ua(c, 2)), x !== null && je(x, c, 2), ho(), Pc(c, 2);
            }
          if (((c = Uc(r)), c === null && Ac(t, n, r, Mo, a), c === l)) break;
          l = c;
        }
        l !== null && r.stopPropagation();
      } else Ac(t, n, r, null, a);
    }
  }
  function Uc(t) {
    return (t = Yl(t)), Bc(t);
  }
  var Mo = null;
  function Bc(t) {
    if (((Mo = null), (t = Ii(t)), t !== null)) {
      var n = f(t);
      if (n === null) t = null;
      else {
        var a = n.tag;
        if (a === 13) {
          if (((t = d(n)), t !== null)) return t;
          t = null;
        } else if (a === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          t = null;
        } else n !== t && (t = null);
      }
    }
    return (Mo = t), null;
  }
  function qy(t) {
    switch (t) {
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
      case "resize":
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
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Q1()) {
          case nh:
            return 2;
          case ih:
            return 8;
          case br:
          case Z1:
            return 32;
          case ah:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Hc = !1,
    ri = null,
    oi = null,
    li = null,
    Ys = new Map(),
    Fs = new Map(),
    ui = [],
    uT =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function Gy(t, n) {
    switch (t) {
      case "focusin":
      case "focusout":
        ri = null;
        break;
      case "dragenter":
      case "dragleave":
        oi = null;
        break;
      case "mouseover":
      case "mouseout":
        li = null;
        break;
      case "pointerover":
      case "pointerout":
        Ys.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fs.delete(n.pointerId);
    }
  }
  function Xs(t, n, a, r, l, c) {
    return t === null || t.nativeEvent !== c
      ? ((t = {
          blockedOn: n,
          domEventName: a,
          eventSystemFlags: r,
          nativeEvent: c,
          targetContainers: [l],
        }),
        n !== null && ((n = Wi(n)), n !== null && Hy(n)),
        t)
      : ((t.eventSystemFlags |= r),
        (n = t.targetContainers),
        l !== null && n.indexOf(l) === -1 && n.push(l),
        t);
  }
  function cT(t, n, a, r, l) {
    switch (n) {
      case "focusin":
        return (ri = Xs(ri, t, n, a, r, l)), !0;
      case "dragenter":
        return (oi = Xs(oi, t, n, a, r, l)), !0;
      case "mouseover":
        return (li = Xs(li, t, n, a, r, l)), !0;
      case "pointerover":
        var c = l.pointerId;
        return Ys.set(c, Xs(Ys.get(c) || null, t, n, a, r, l)), !0;
      case "gotpointercapture":
        return (
          (c = l.pointerId), Fs.set(c, Xs(Fs.get(c) || null, t, n, a, r, l)), !0
        );
    }
    return !1;
  }
  function Yy(t) {
    var n = Ii(t.target);
    if (n !== null) {
      var a = f(n);
      if (a !== null) {
        if (((n = a.tag), n === 13)) {
          if (((n = d(a)), n !== null)) {
            (t.blockedOn = n),
              iS(t.priority, function () {
                if (a.tag === 13) {
                  var r = Ne();
                  r = _l(r);
                  var l = ua(a, r);
                  l !== null && je(l, a, r), Pc(a, r);
                }
              });
            return;
          }
        } else if (n === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Oo(t) {
    if (t.blockedOn !== null) return !1;
    for (var n = t.targetContainers; 0 < n.length; ) {
      var a = Uc(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var r = new a.constructor(a.type, a);
        (Gl = r), a.target.dispatchEvent(r), (Gl = null);
      } else return (n = Wi(a)), n !== null && Hy(n), (t.blockedOn = a), !1;
      n.shift();
    }
    return !0;
  }
  function Fy(t, n, a) {
    Oo(t) && a.delete(n);
  }
  function fT() {
    (Hc = !1),
      ri !== null && Oo(ri) && (ri = null),
      oi !== null && Oo(oi) && (oi = null),
      li !== null && Oo(li) && (li = null),
      Ys.forEach(Fy),
      Fs.forEach(Fy);
  }
  function Do(t, n) {
    t.blockedOn === n &&
      ((t.blockedOn = null),
      Hc ||
        ((Hc = !0),
        e.unstable_scheduleCallback(e.unstable_NormalPriority, fT)));
  }
  var No = null;
  function Xy(t) {
    No !== t &&
      ((No = t),
      e.unstable_scheduleCallback(e.unstable_NormalPriority, function () {
        No === t && (No = null);
        for (var n = 0; n < t.length; n += 3) {
          var a = t[n],
            r = t[n + 1],
            l = t[n + 2];
          if (typeof r != "function") {
            if (Bc(r || a) === null) continue;
            break;
          }
          var c = Wi(a);
          c !== null &&
            (t.splice(n, 3),
            (n -= 3),
            Bu(c, { pending: !0, data: l, method: a.method, action: r }, r, l));
        }
      }));
  }
  function Ks(t) {
    function n(A) {
      return Do(A, t);
    }
    ri !== null && Do(ri, t),
      oi !== null && Do(oi, t),
      li !== null && Do(li, t),
      Ys.forEach(n),
      Fs.forEach(n);
    for (var a = 0; a < ui.length; a++) {
      var r = ui[a];
      r.blockedOn === t && (r.blockedOn = null);
    }
    for (; 0 < ui.length && ((a = ui[0]), a.blockedOn === null); )
      Yy(a), a.blockedOn === null && ui.shift();
    if (((a = (t.ownerDocument || t).$$reactFormReplay), a != null))
      for (r = 0; r < a.length; r += 3) {
        var l = a[r],
          c = a[r + 1],
          g = l[ye] || null;
        if (typeof c == "function") g || Xy(a);
        else if (g) {
          var x = null;
          if (c && c.hasAttribute("formAction")) {
            if (((l = c), (g = c[ye] || null))) x = g.formAction;
            else if (Bc(l) !== null) continue;
          } else x = g.action;
          typeof x == "function" ? (a[r + 1] = x) : (a.splice(r, 3), (r -= 3)),
            Xy(a);
        }
      }
  }
  function qc(t) {
    this._internalRoot = t;
  }
  (jo.prototype.render = qc.prototype.render =
    function (t) {
      var n = this._internalRoot;
      if (n === null) throw Error(o(409));
      var a = n.current,
        r = Ne();
      Uy(a, r, t, n, null, null);
    }),
    (jo.prototype.unmount = qc.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var n = t.containerInfo;
          Uy(t.current, 2, null, t, null, null), ho(), (n[Zi] = null);
        }
      });
  function jo(t) {
    this._internalRoot = t;
  }
  jo.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var n = uh();
      t = { blockedOn: null, target: t, priority: n };
      for (var a = 0; a < ui.length && n !== 0 && n < ui[a].priority; a++);
      ui.splice(a, 0, t), a === 0 && Yy(t);
    }
  };
  var Ky = i.version;
  if (Ky !== "19.1.0") throw Error(o(527, Ky, "19.1.0"));
  Q.findDOMNode = function (t) {
    var n = t._reactInternals;
    if (n === void 0)
      throw typeof t.render == "function"
        ? Error(o(188))
        : ((t = Object.keys(t).join(",")), Error(o(268, t)));
    return (
      (t = m(n)),
      (t = t !== null ? p(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var dT = {
    bundleType: 0,
    version: "19.1.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: _,
    reconcilerVersion: "19.1.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var _o = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!_o.isDisabled && _o.supportsFiber)
      try {
        (Wa = _o.inject(dT)), (Ee = _o);
      } catch {}
  }
  return (
    (Zs.createRoot = function (t, n) {
      if (!u(t)) throw Error(o(299));
      var a = !1,
        r = "",
        l = up,
        c = cp,
        g = fp,
        x = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (a = !0),
          n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (l = n.onUncaughtError),
          n.onCaughtError !== void 0 && (c = n.onCaughtError),
          n.onRecoverableError !== void 0 && (g = n.onRecoverableError),
          n.unstable_transitionCallbacks !== void 0 &&
            (x = n.unstable_transitionCallbacks)),
        (n = Py(t, 1, !1, null, null, a, r, l, c, g, x, null)),
        (t[Zi] = n.current),
        Ec(t),
        new qc(n)
      );
    }),
    (Zs.hydrateRoot = function (t, n, a) {
      if (!u(t)) throw Error(o(299));
      var r = !1,
        l = "",
        c = up,
        g = cp,
        x = fp,
        A = null,
        L = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (r = !0),
          a.identifierPrefix !== void 0 && (l = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (c = a.onUncaughtError),
          a.onCaughtError !== void 0 && (g = a.onCaughtError),
          a.onRecoverableError !== void 0 && (x = a.onRecoverableError),
          a.unstable_transitionCallbacks !== void 0 &&
            (A = a.unstable_transitionCallbacks),
          a.formState !== void 0 && (L = a.formState)),
        (n = Py(t, 1, !0, n, a ?? null, r, l, c, g, x, A, L)),
        (n.context = ky(null)),
        (a = n.current),
        (r = Ne()),
        (r = _l(r)),
        (l = Xn(r)),
        (l.callback = null),
        Kn(a, l, r),
        (a = r),
        (n.current.lanes = a),
        $a(n, a),
        dn(n),
        (t[Zi] = n.current),
        Ec(t),
        new jo(n)
      );
    }),
    (Zs.version = "19.1.0"),
    Zs
  );
}
var ig;
function wT() {
  if (ig) return Yc.exports;
  ig = 1;
  function e() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (i) {
        console.error(i);
      }
  }
  return e(), (Yc.exports = ST()), Yc.exports;
}
var TT = wT();
function ET(e, i) {
  if (e instanceof RegExp) return { keys: !1, pattern: e };
  var s,
    o,
    u,
    f,
    d = [],
    h = "",
    m = e.split("/");
  for (m[0] || m.shift(); (u = m.shift()); )
    (s = u[0]),
      s === "*"
        ? (d.push(s), (h += u[1] === "?" ? "(?:/(.*))?" : "/(.*)"))
        : s === ":"
        ? ((o = u.indexOf("?", 1)),
          (f = u.indexOf(".", 1)),
          d.push(u.substring(1, ~o ? o : ~f ? f : u.length)),
          (h += ~o && !~f ? "(?:/([^/]+?))?" : "/([^/]+?)"),
          ~f && (h += (~o ? "?" : "") + "\\" + u.substring(f)))
        : (h += "/" + u);
  return {
    keys: d,
    pattern: new RegExp("^" + h + (i ? "(?=$|/)" : "/?$"), "i"),
  };
}
var E = pl();
const de = f0(E),
  h0 = mT({ __proto__: null, default: de }, [E]);
var Zc = { exports: {} },
  Ic = {};
var ag;
function AT() {
  if (ag) return Ic;
  ag = 1;
  var e = pl();
  function i(v, b) {
    return (v === b && (v !== 0 || 1 / v === 1 / b)) || (v !== v && b !== b);
  }
  var s = typeof Object.is == "function" ? Object.is : i,
    o = e.useState,
    u = e.useEffect,
    f = e.useLayoutEffect,
    d = e.useDebugValue;
  function h(v, b) {
    var w = b(),
      T = o({ inst: { value: w, getSnapshot: b } }),
      C = T[0].inst,
      M = T[1];
    return (
      f(
        function () {
          (C.value = w), (C.getSnapshot = b), m(C) && M({ inst: C });
        },
        [v, w, b]
      ),
      u(
        function () {
          return (
            m(C) && M({ inst: C }),
            v(function () {
              m(C) && M({ inst: C });
            })
          );
        },
        [v]
      ),
      d(w),
      w
    );
  }
  function m(v) {
    var b = v.getSnapshot;
    v = v.value;
    try {
      var w = b();
      return !s(v, w);
    } catch {
      return !0;
    }
  }
  function p(v, b) {
    return b();
  }
  var y =
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
      ? p
      : h;
  return (
    (Ic.useSyncExternalStore =
      e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : y),
    Ic
  );
}
var sg;
function RT() {
  return sg || ((sg = 1), (Zc.exports = AT())), Zc.exports;
}
var CT = RT();
const MT = h0.useInsertionEffect,
  OT =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  DT = OT ? E.useLayoutEffect : E.useEffect,
  NT = MT || DT,
  m0 = (e) => {
    const i = E.useRef([e, (...s) => i[0](...s)]).current;
    return (
      NT(() => {
        i[0] = e;
      }),
      i[1]
    );
  },
  jT = "popstate",
  rd = "pushState",
  od = "replaceState",
  _T = "hashchange",
  rg = [jT, rd, od, _T],
  VT = (e) => {
    for (const i of rg) addEventListener(i, e);
    return () => {
      for (const i of rg) removeEventListener(i, e);
    };
  },
  p0 = (e, i) => CT.useSyncExternalStore(VT, e, i),
  og = () => location.search,
  zT = ({ ssrSearch: e } = {}) => p0(og, e != null ? () => e : og),
  lg = () => location.pathname,
  LT = ({ ssrPath: e } = {}) => p0(lg, e != null ? () => e : lg),
  PT = (e, { replace: i = !1, state: s = null } = {}) =>
    history[i ? od : rd](s, "", e),
  kT = (e = {}) => [LT(e), PT],
  ug = Symbol.for("wouter_v3");
if (typeof history < "u" && typeof window[ug] > "u") {
  for (const e of [rd, od]) {
    const i = history[e];
    history[e] = function () {
      const s = i.apply(this, arguments),
        o = new Event(e);
      return (o.arguments = arguments), dispatchEvent(o), s;
    };
  }
  Object.defineProperty(window, ug, { value: !0 });
}
const UT = (e, i) =>
    i.toLowerCase().indexOf(e.toLowerCase())
      ? "~" + i
      : i.slice(e.length) || "/",
  y0 = (e = "") => (e === "/" ? "" : e),
  BT = (e, i) => (e[0] === "~" ? e.slice(1) : y0(i) + e),
  HT = (e = "", i) => UT(cg(y0(e)), cg(i)),
  cg = (e) => {
    try {
      return decodeURI(e);
    } catch {
      return e;
    }
  },
  g0 = {
    hook: kT,
    searchHook: zT,
    parser: ET,
    base: "",
    ssrPath: void 0,
    ssrSearch: void 0,
    ssrContext: void 0,
    hrefs: (e) => e,
    aroundNav: (e, i, s) => e(i, s),
  },
  v0 = E.createContext(g0),
  yl = () => E.useContext(v0),
  b0 = {},
  x0 = E.createContext(b0),
  qT = () => E.useContext(x0),
  ld = (e) => {
    const [i, s] = e.hook(e);
    return [HT(e.base, i), m0((o, u) => e.aroundNav(s, BT(o, e.base), u))];
  },
  S0 = (e, i, s, o) => {
    const { pattern: u, keys: f } =
        i instanceof RegExp ? { keys: !1, pattern: i } : e(i || "*", o),
      d = u.exec(s) || [],
      [h, ...m] = d;
    return h !== void 0
      ? [
          !0,
          (() => {
            const p =
              f !== !1
                ? Object.fromEntries(f.map((v, b) => [v, m[b]]))
                : d.groups;
            let y = { ...m };
            return p && Object.assign(y, p), y;
          })(),
          ...(o ? [h] : []),
        ]
      : [!1, null];
  },
  w0 = ({ children: e, ...i }) => {
    const s = yl(),
      o = i.hook ? g0 : s;
    let u = o;
    const [f, d = i.ssrSearch ?? ""] = i.ssrPath?.split("?") ?? [];
    f && ((i.ssrSearch = d), (i.ssrPath = f)),
      (i.hrefs = i.hrefs ?? i.hook?.hrefs),
      (i.searchHook = i.searchHook ?? i.hook?.searchHook);
    let h = E.useRef({}),
      m = h.current,
      p = m;
    for (let y in o) {
      const v = y === "base" ? o[y] + (i[y] ?? "") : i[y] ?? o[y];
      m === p && v !== p[y] && (h.current = p = { ...p }),
        (p[y] = v),
        (v !== o[y] || v !== u[y]) && (u = p);
    }
    return E.createElement(v0.Provider, { value: u, children: e });
  },
  fg = ({ children: e, component: i }, s) =>
    i ? E.createElement(i, { params: s }) : typeof e == "function" ? e(s) : e,
  GT = (e) => {
    let i = E.useRef(b0);
    const s = i.current;
    return (i.current =
      Object.keys(e).length !== Object.keys(s).length ||
      Object.entries(e).some(([o, u]) => u !== s[o])
        ? e
        : s);
  },
  dg = ({ path: e, nest: i, match: s, ...o }) => {
    const u = yl(),
      [f] = ld(u),
      [d, h, m] = s ?? S0(u.parser, e, f, i),
      p = GT({ ...qT(), ...h });
    if (!d) return null;
    const y = m ? E.createElement(w0, { base: m }, fg(o, p)) : fg(o, p);
    return E.createElement(x0.Provider, { value: p, children: y });
  };
E.forwardRef((e, i) => {
  const s = yl(),
    [o, u] = ld(s),
    {
      to: f = "",
      href: d = f,
      onClick: h,
      asChild: m,
      children: p,
      className: y,
      replace: v,
      state: b,
      transition: w,
      ...T
    } = e,
    C = m0((N) => {
      N.ctrlKey ||
        N.metaKey ||
        N.altKey ||
        N.shiftKey ||
        N.button !== 0 ||
        (h?.(N), N.defaultPrevented || (N.preventDefault(), u(d, e)));
    }),
    M = s.hrefs(d[0] === "~" ? d.slice(1) : s.base + d, s);
  return m && E.isValidElement(p)
    ? E.cloneElement(p, { onClick: C, href: M })
    : E.createElement("a", {
        ...T,
        onClick: C,
        href: M,
        className: y?.call ? y(o === d) : y,
        children: p,
        ref: i,
      });
});
const T0 = (e) =>
    Array.isArray(e)
      ? e.flatMap((i) => T0(i && i.type === E.Fragment ? i.props.children : i))
      : [e],
  YT = ({ children: e, location: i }) => {
    const s = yl(),
      [o] = ld(s);
    for (const u of T0(e)) {
      let f = 0;
      if (
        E.isValidElement(u) &&
        (f = S0(s.parser, u.props.path, i || o, u.props.nest))[0]
      )
        return E.cloneElement(u, { match: f });
    }
    return null;
  };
var gl = class {
    constructor() {
      (this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  FT = {
    setTimeout: (e, i) => setTimeout(e, i),
    clearTimeout: (e) => clearTimeout(e),
    setInterval: (e, i) => setInterval(e, i),
    clearInterval: (e) => clearInterval(e),
  },
  XT = class {
    #t = FT;
    #n = !1;
    setTimeoutProvider(e) {
      this.#t = e;
    }
    setTimeout(e, i) {
      return this.#t.setTimeout(e, i);
    }
    clearTimeout(e) {
      this.#t.clearTimeout(e);
    }
    setInterval(e, i) {
      return this.#t.setInterval(e, i);
    }
    clearInterval(e) {
      this.#t.clearInterval(e);
    }
  },
  Tf = new XT();
function KT(e) {
  setTimeout(e, 0);
}
var vl = typeof window > "u" || "Deno" in globalThis;
function $e() {}
function QT(e, i) {
  return typeof e == "function" ? e(i) : e;
}
function ZT(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function IT(e, i) {
  return Math.max(e + (i || 0) - Date.now(), 0);
}
function Ef(e, i) {
  return typeof e == "function" ? e(i) : e;
}
function WT(e, i) {
  return typeof e == "function" ? e(i) : e;
}
function hg(e, i) {
  const {
    type: s = "all",
    exact: o,
    fetchStatus: u,
    predicate: f,
    queryKey: d,
    stale: h,
  } = e;
  if (d) {
    if (o) {
      if (i.queryHash !== ud(d, i.options)) return !1;
    } else if (!sr(i.queryKey, d)) return !1;
  }
  if (s !== "all") {
    const m = i.isActive();
    if ((s === "active" && !m) || (s === "inactive" && m)) return !1;
  }
  return !(
    (typeof h == "boolean" && i.isStale() !== h) ||
    (u && u !== i.state.fetchStatus) ||
    (f && !f(i))
  );
}
function mg(e, i) {
  const { exact: s, status: o, predicate: u, mutationKey: f } = e;
  if (f) {
    if (!i.options.mutationKey) return !1;
    if (s) {
      if (ar(i.options.mutationKey) !== ar(f)) return !1;
    } else if (!sr(i.options.mutationKey, f)) return !1;
  }
  return !((o && i.state.status !== o) || (u && !u(i)));
}
function ud(e, i) {
  return (i?.queryKeyHashFn || ar)(e);
}
function ar(e) {
  return JSON.stringify(e, (i, s) =>
    Af(s)
      ? Object.keys(s)
          .sort()
          .reduce((o, u) => ((o[u] = s[u]), o), {})
      : s
  );
}
function sr(e, i) {
  return e === i
    ? !0
    : typeof e != typeof i
    ? !1
    : e && i && typeof e == "object" && typeof i == "object"
    ? Object.keys(i).every((s) => sr(e[s], i[s]))
    : !1;
}
var JT = Object.prototype.hasOwnProperty;
function E0(e, i, s = 0) {
  if (e === i) return e;
  if (s > 500) return i;
  const o = pg(e) && pg(i);
  if (!o && !(Af(e) && Af(i))) return i;
  const f = (o ? e : Object.keys(e)).length,
    d = o ? i : Object.keys(i),
    h = d.length,
    m = o ? new Array(h) : {};
  let p = 0;
  for (let y = 0; y < h; y++) {
    const v = o ? y : d[y],
      b = e[v],
      w = i[v];
    if (b === w) {
      (m[v] = b), (o ? y < f : JT.call(e, v)) && p++;
      continue;
    }
    if (
      b === null ||
      w === null ||
      typeof b != "object" ||
      typeof w != "object"
    ) {
      m[v] = w;
      continue;
    }
    const T = E0(b, w, s + 1);
    (m[v] = T), T === b && p++;
  }
  return f === h && p === f ? e : m;
}
function pg(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Af(e) {
  if (!yg(e)) return !1;
  const i = e.constructor;
  if (i === void 0) return !0;
  const s = i.prototype;
  return !(
    !yg(s) ||
    !s.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function yg(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function $T(e) {
  return new Promise((i) => {
    Tf.setTimeout(i, e);
  });
}
function tE(e, i, s) {
  return typeof s.structuralSharing == "function"
    ? s.structuralSharing(e, i)
    : s.structuralSharing !== !1
    ? E0(e, i)
    : i;
}
function eE(e, i, s = 0) {
  const o = [...e, i];
  return s && o.length > s ? o.slice(1) : o;
}
function nE(e, i, s = 0) {
  const o = [i, ...e];
  return s && o.length > s ? o.slice(0, -1) : o;
}
var cd = Symbol();
function A0(e, i) {
  return !e.queryFn && i?.initialPromise
    ? () => i.initialPromise
    : !e.queryFn || e.queryFn === cd
    ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
    : e.queryFn;
}
function iE(e, i, s) {
  let o = !1,
    u;
  return (
    Object.defineProperty(e, "signal", {
      enumerable: !0,
      get: () => (
        (u ??= i()),
        o ||
          ((o = !0),
          u.aborted ? s() : u.addEventListener("abort", s, { once: !0 })),
        u
      ),
    }),
    e
  );
}
var aE = class extends gl {
    #t;
    #n;
    #e;
    constructor() {
      super(),
        (this.#e = (e) => {
          if (!vl && window.addEventListener) {
            const i = () => e();
            return (
              window.addEventListener("visibilitychange", i, !1),
              () => {
                window.removeEventListener("visibilitychange", i);
              }
            );
          }
        });
    }
    onSubscribe() {
      this.#n || this.setEventListener(this.#e);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#n?.(), (this.#n = void 0));
    }
    setEventListener(e) {
      (this.#e = e),
        this.#n?.(),
        (this.#n = e((i) => {
          typeof i == "boolean" ? this.setFocused(i) : this.onFocus();
        }));
    }
    setFocused(e) {
      this.#t !== e && ((this.#t = e), this.onFocus());
    }
    onFocus() {
      const e = this.isFocused();
      this.listeners.forEach((i) => {
        i(e);
      });
    }
    isFocused() {
      return typeof this.#t == "boolean"
        ? this.#t
        : globalThis.document?.visibilityState !== "hidden";
    }
  },
  R0 = new aE();
function sE() {
  let e, i;
  const s = new Promise((u, f) => {
    (e = u), (i = f);
  });
  (s.status = "pending"), s.catch(() => {});
  function o(u) {
    Object.assign(s, u), delete s.resolve, delete s.reject;
  }
  return (
    (s.resolve = (u) => {
      o({ status: "fulfilled", value: u }), e(u);
    }),
    (s.reject = (u) => {
      o({ status: "rejected", reason: u }), i(u);
    }),
    s
  );
}
var rE = KT;
function oE() {
  let e = [],
    i = 0,
    s = (h) => {
      h();
    },
    o = (h) => {
      h();
    },
    u = rE;
  const f = (h) => {
      i
        ? e.push(h)
        : u(() => {
            s(h);
          });
    },
    d = () => {
      const h = e;
      (e = []),
        h.length &&
          u(() => {
            o(() => {
              h.forEach((m) => {
                s(m);
              });
            });
          });
    };
  return {
    batch: (h) => {
      let m;
      i++;
      try {
        m = h();
      } finally {
        i--, i || d();
      }
      return m;
    },
    batchCalls:
      (h) =>
      (...m) => {
        f(() => {
          h(...m);
        });
      },
    schedule: f,
    setNotifyFunction: (h) => {
      s = h;
    },
    setBatchNotifyFunction: (h) => {
      o = h;
    },
    setScheduler: (h) => {
      u = h;
    },
  };
}
var he = oE(),
  lE = class extends gl {
    #t = !0;
    #n;
    #e;
    constructor() {
      super(),
        (this.#e = (e) => {
          if (!vl && window.addEventListener) {
            const i = () => e(!0),
              s = () => e(!1);
            return (
              window.addEventListener("online", i, !1),
              window.addEventListener("offline", s, !1),
              () => {
                window.removeEventListener("online", i),
                  window.removeEventListener("offline", s);
              }
            );
          }
        });
    }
    onSubscribe() {
      this.#n || this.setEventListener(this.#e);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#n?.(), (this.#n = void 0));
    }
    setEventListener(e) {
      (this.#e = e), this.#n?.(), (this.#n = e(this.setOnline.bind(this)));
    }
    setOnline(e) {
      this.#t !== e &&
        ((this.#t = e),
        this.listeners.forEach((s) => {
          s(e);
        }));
    }
    isOnline() {
      return this.#t;
    }
  },
  $o = new lE();
function uE(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function C0(e) {
  return (e ?? "online") === "online" ? $o.isOnline() : !0;
}
var Rf = class extends Error {
  constructor(e) {
    super("CancelledError"),
      (this.revert = e?.revert),
      (this.silent = e?.silent);
  }
};
function M0(e) {
  let i = !1,
    s = 0,
    o;
  const u = sE(),
    f = () => u.status !== "pending",
    d = (C) => {
      if (!f()) {
        const M = new Rf(C);
        b(M), e.onCancel?.(M);
      }
    },
    h = () => {
      i = !0;
    },
    m = () => {
      i = !1;
    },
    p = () =>
      R0.isFocused() &&
      (e.networkMode === "always" || $o.isOnline()) &&
      e.canRun(),
    y = () => C0(e.networkMode) && e.canRun(),
    v = (C) => {
      f() || (o?.(), u.resolve(C));
    },
    b = (C) => {
      f() || (o?.(), u.reject(C));
    },
    w = () =>
      new Promise((C) => {
        (o = (M) => {
          (f() || p()) && C(M);
        }),
          e.onPause?.();
      }).then(() => {
        (o = void 0), f() || e.onContinue?.();
      }),
    T = () => {
      if (f()) return;
      let C;
      const M = s === 0 ? e.initialPromise : void 0;
      try {
        C = M ?? e.fn();
      } catch (N) {
        C = Promise.reject(N);
      }
      Promise.resolve(C)
        .then(v)
        .catch((N) => {
          if (f()) return;
          const z = e.retry ?? (vl ? 0 : 3),
            j = e.retryDelay ?? uE,
            B = typeof j == "function" ? j(s, N) : j,
            U =
              z === !0 ||
              (typeof z == "number" && s < z) ||
              (typeof z == "function" && z(s, N));
          if (i || !U) {
            b(N);
            return;
          }
          s++,
            e.onFail?.(s, N),
            $T(B)
              .then(() => (p() ? void 0 : w()))
              .then(() => {
                i ? b(N) : T();
              });
        });
    };
  return {
    promise: u,
    status: () => u.status,
    cancel: d,
    continue: () => (o?.(), u),
    cancelRetry: h,
    continueRetry: m,
    canStart: y,
    start: () => (y() ? T() : w().then(T), u),
  };
}
var O0 = class {
    #t;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      this.clearGcTimeout(),
        ZT(this.gcTime) &&
          (this.#t = Tf.setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime));
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (vl ? 1 / 0 : 300 * 1e3));
    }
    clearGcTimeout() {
      this.#t && (Tf.clearTimeout(this.#t), (this.#t = void 0));
    }
  },
  cE = class extends O0 {
    #t;
    #n;
    #e;
    #a;
    #i;
    #r;
    #o;
    constructor(e) {
      super(),
        (this.#o = !1),
        (this.#r = e.defaultOptions),
        this.setOptions(e.options),
        (this.observers = []),
        (this.#a = e.client),
        (this.#e = this.#a.getQueryCache()),
        (this.queryKey = e.queryKey),
        (this.queryHash = e.queryHash),
        (this.#t = vg(this.options)),
        (this.state = e.state ?? this.#t),
        this.scheduleGc();
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#i?.promise;
    }
    setOptions(e) {
      if (
        ((this.options = { ...this.#r, ...e }),
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0)
      ) {
        const i = vg(this.options);
        i.data !== void 0 &&
          (this.setState(gg(i.data, i.dataUpdatedAt)), (this.#t = i));
      }
    }
    optionalRemove() {
      !this.observers.length &&
        this.state.fetchStatus === "idle" &&
        this.#e.remove(this);
    }
    setData(e, i) {
      const s = tE(this.state.data, e, this.options);
      return (
        this.#s({
          data: s,
          type: "success",
          dataUpdatedAt: i?.updatedAt,
          manual: i?.manual,
        }),
        s
      );
    }
    setState(e, i) {
      this.#s({ type: "setState", state: e, setStateOptions: i });
    }
    cancel(e) {
      const i = this.#i?.promise;
      return this.#i?.cancel(e), i ? i.then($e).catch($e) : Promise.resolve();
    }
    destroy() {
      super.destroy(), this.cancel({ silent: !0 });
    }
    reset() {
      this.destroy(), this.setState(this.#t);
    }
    isActive() {
      return this.observers.some((e) => WT(e.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === cd ||
            this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
    }
    isStatic() {
      return this.getObserversCount() > 0
        ? this.observers.some((e) => Ef(e.options.staleTime, this) === "static")
        : !1;
    }
    isStale() {
      return this.getObserversCount() > 0
        ? this.observers.some((e) => e.getCurrentResult().isStale)
        : this.state.data === void 0 || this.state.isInvalidated;
    }
    isStaleByTime(e = 0) {
      return this.state.data === void 0
        ? !0
        : e === "static"
        ? !1
        : this.state.isInvalidated
        ? !0
        : !IT(this.state.dataUpdatedAt, e);
    }
    onFocus() {
      this.observers
        .find((i) => i.shouldFetchOnWindowFocus())
        ?.refetch({ cancelRefetch: !1 }),
        this.#i?.continue();
    }
    onOnline() {
      this.observers
        .find((i) => i.shouldFetchOnReconnect())
        ?.refetch({ cancelRefetch: !1 }),
        this.#i?.continue();
    }
    addObserver(e) {
      this.observers.includes(e) ||
        (this.observers.push(e),
        this.clearGcTimeout(),
        this.#e.notify({ type: "observerAdded", query: this, observer: e }));
    }
    removeObserver(e) {
      this.observers.includes(e) &&
        ((this.observers = this.observers.filter((i) => i !== e)),
        this.observers.length ||
          (this.#i &&
            (this.#o ? this.#i.cancel({ revert: !0 }) : this.#i.cancelRetry()),
          this.scheduleGc()),
        this.#e.notify({ type: "observerRemoved", query: this, observer: e }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    invalidate() {
      this.state.isInvalidated || this.#s({ type: "invalidate" });
    }
    async fetch(e, i) {
      if (
        this.state.fetchStatus !== "idle" &&
        this.#i?.status() !== "rejected"
      ) {
        if (this.state.data !== void 0 && i?.cancelRefetch)
          this.cancel({ silent: !0 });
        else if (this.#i) return this.#i.continueRetry(), this.#i.promise;
      }
      if ((e && this.setOptions(e), !this.options.queryFn)) {
        const h = this.observers.find((m) => m.options.queryFn);
        h && this.setOptions(h.options);
      }
      const s = new AbortController(),
        o = (h) => {
          Object.defineProperty(h, "signal", {
            enumerable: !0,
            get: () => ((this.#o = !0), s.signal),
          });
        },
        u = () => {
          const h = A0(this.options, i),
            p = (() => {
              const y = {
                client: this.#a,
                queryKey: this.queryKey,
                meta: this.meta,
              };
              return o(y), y;
            })();
          return (
            (this.#o = !1),
            this.options.persister ? this.options.persister(h, p, this) : h(p)
          );
        },
        d = (() => {
          const h = {
            fetchOptions: i,
            options: this.options,
            queryKey: this.queryKey,
            client: this.#a,
            state: this.state,
            fetchFn: u,
          };
          return o(h), h;
        })();
      this.options.behavior?.onFetch(d, this),
        (this.#n = this.state),
        (this.state.fetchStatus === "idle" ||
          this.state.fetchMeta !== d.fetchOptions?.meta) &&
          this.#s({ type: "fetch", meta: d.fetchOptions?.meta }),
        (this.#i = M0({
          initialPromise: i?.initialPromise,
          fn: d.fetchFn,
          onCancel: (h) => {
            h instanceof Rf &&
              h.revert &&
              this.setState({ ...this.#n, fetchStatus: "idle" }),
              s.abort();
          },
          onFail: (h, m) => {
            this.#s({ type: "failed", failureCount: h, error: m });
          },
          onPause: () => {
            this.#s({ type: "pause" });
          },
          onContinue: () => {
            this.#s({ type: "continue" });
          },
          retry: d.options.retry,
          retryDelay: d.options.retryDelay,
          networkMode: d.options.networkMode,
          canRun: () => !0,
        }));
      try {
        const h = await this.#i.start();
        if (h === void 0)
          throw new Error(`${this.queryHash} data is undefined`);
        return (
          this.setData(h),
          this.#e.config.onSuccess?.(h, this),
          this.#e.config.onSettled?.(h, this.state.error, this),
          h
        );
      } catch (h) {
        if (h instanceof Rf) {
          if (h.silent) return this.#i.promise;
          if (h.revert) {
            if (this.state.data === void 0) throw h;
            return this.state.data;
          }
        }
        throw (
          (this.#s({ type: "error", error: h }),
          this.#e.config.onError?.(h, this),
          this.#e.config.onSettled?.(this.state.data, h, this),
          h)
        );
      } finally {
        this.scheduleGc();
      }
    }
    #s(e) {
      const i = (s) => {
        switch (e.type) {
          case "failed":
            return {
              ...s,
              fetchFailureCount: e.failureCount,
              fetchFailureReason: e.error,
            };
          case "pause":
            return { ...s, fetchStatus: "paused" };
          case "continue":
            return { ...s, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...s,
              ...fE(s.data, this.options),
              fetchMeta: e.meta ?? null,
            };
          case "success":
            const o = {
              ...s,
              ...gg(e.data, e.dataUpdatedAt),
              dataUpdateCount: s.dataUpdateCount + 1,
              ...(!e.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
            return (this.#n = e.manual ? o : void 0), o;
          case "error":
            const u = e.error;
            return {
              ...s,
              error: u,
              errorUpdateCount: s.errorUpdateCount + 1,
              errorUpdatedAt: Date.now(),
              fetchFailureCount: s.fetchFailureCount + 1,
              fetchFailureReason: u,
              fetchStatus: "idle",
              status: "error",
              isInvalidated: !0,
            };
          case "invalidate":
            return { ...s, isInvalidated: !0 };
          case "setState":
            return { ...s, ...e.state };
        }
      };
      (this.state = i(this.state)),
        he.batch(() => {
          this.observers.forEach((s) => {
            s.onQueryUpdate();
          }),
            this.#e.notify({ query: this, type: "updated", action: e });
        });
    }
  };
function fE(e, i) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: C0(i.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function gg(e, i) {
  return {
    data: e,
    dataUpdatedAt: i ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success",
  };
}
function vg(e) {
  const i =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    s = i !== void 0,
    o = s
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: i,
    dataUpdateCount: 0,
    dataUpdatedAt: s ? o ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: s ? "success" : "pending",
    fetchStatus: "idle",
  };
}
function bg(e) {
  return {
    onFetch: (i, s) => {
      const o = i.options,
        u = i.fetchOptions?.meta?.fetchMore?.direction,
        f = i.state.data?.pages || [],
        d = i.state.data?.pageParams || [];
      let h = { pages: [], pageParams: [] },
        m = 0;
      const p = async () => {
        let y = !1;
        const v = (T) => {
            iE(
              T,
              () => i.signal,
              () => (y = !0)
            );
          },
          b = A0(i.options, i.fetchOptions),
          w = async (T, C, M) => {
            if (y) return Promise.reject();
            if (C == null && T.pages.length) return Promise.resolve(T);
            const z = (() => {
                const K = {
                  client: i.client,
                  queryKey: i.queryKey,
                  pageParam: C,
                  direction: M ? "backward" : "forward",
                  meta: i.options.meta,
                };
                return v(K), K;
              })(),
              j = await b(z),
              { maxPages: B } = i.options,
              U = M ? nE : eE;
            return {
              pages: U(T.pages, j, B),
              pageParams: U(T.pageParams, C, B),
            };
          };
        if (u && f.length) {
          const T = u === "backward",
            C = T ? dE : xg,
            M = { pages: f, pageParams: d },
            N = C(o, M);
          h = await w(M, N, T);
        } else {
          const T = e ?? f.length;
          do {
            const C = m === 0 ? d[0] ?? o.initialPageParam : xg(o, h);
            if (m > 0 && C == null) break;
            (h = await w(h, C)), m++;
          } while (m < T);
        }
        return h;
      };
      i.options.persister
        ? (i.fetchFn = () =>
            i.options.persister?.(
              p,
              {
                client: i.client,
                queryKey: i.queryKey,
                meta: i.options.meta,
                signal: i.signal,
              },
              s
            ))
        : (i.fetchFn = p);
    },
  };
}
function xg(e, { pages: i, pageParams: s }) {
  const o = i.length - 1;
  return i.length > 0 ? e.getNextPageParam(i[o], i, s[o], s) : void 0;
}
function dE(e, { pages: i, pageParams: s }) {
  return i.length > 0 ? e.getPreviousPageParam?.(i[0], i, s[0], s) : void 0;
}
var hE = class extends O0 {
  #t;
  #n;
  #e;
  #a;
  constructor(e) {
    super(),
      (this.#t = e.client),
      (this.mutationId = e.mutationId),
      (this.#e = e.mutationCache),
      (this.#n = []),
      (this.state = e.state || mE()),
      this.setOptions(e.options),
      this.scheduleGc();
  }
  setOptions(e) {
    (this.options = e), this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#n.includes(e) ||
      (this.#n.push(e),
      this.clearGcTimeout(),
      this.#e.notify({ type: "observerAdded", mutation: this, observer: e }));
  }
  removeObserver(e) {
    (this.#n = this.#n.filter((i) => i !== e)),
      this.scheduleGc(),
      this.#e.notify({ type: "observerRemoved", mutation: this, observer: e });
  }
  optionalRemove() {
    this.#n.length ||
      (this.state.status === "pending"
        ? this.scheduleGc()
        : this.#e.remove(this));
  }
  continue() {
    return this.#a?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    const i = () => {
        this.#i({ type: "continue" });
      },
      s = {
        client: this.#t,
        meta: this.options.meta,
        mutationKey: this.options.mutationKey,
      };
    this.#a = M0({
      fn: () =>
        this.options.mutationFn
          ? this.options.mutationFn(e, s)
          : Promise.reject(new Error("No mutationFn found")),
      onFail: (f, d) => {
        this.#i({ type: "failed", failureCount: f, error: d });
      },
      onPause: () => {
        this.#i({ type: "pause" });
      },
      onContinue: i,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#e.canRun(this),
    });
    const o = this.state.status === "pending",
      u = !this.#a.canStart();
    try {
      if (o) i();
      else {
        this.#i({ type: "pending", variables: e, isPaused: u }),
          this.#e.config.onMutate &&
            (await this.#e.config.onMutate(e, this, s));
        const d = await this.options.onMutate?.(e, s);
        d !== this.state.context &&
          this.#i({ type: "pending", context: d, variables: e, isPaused: u });
      }
      const f = await this.#a.start();
      return (
        await this.#e.config.onSuccess?.(f, e, this.state.context, this, s),
        await this.options.onSuccess?.(f, e, this.state.context, s),
        await this.#e.config.onSettled?.(
          f,
          null,
          this.state.variables,
          this.state.context,
          this,
          s
        ),
        await this.options.onSettled?.(f, null, e, this.state.context, s),
        this.#i({ type: "success", data: f }),
        f
      );
    } catch (f) {
      try {
        await this.#e.config.onError?.(f, e, this.state.context, this, s);
      } catch (d) {
        Promise.reject(d);
      }
      try {
        await this.options.onError?.(f, e, this.state.context, s);
      } catch (d) {
        Promise.reject(d);
      }
      try {
        await this.#e.config.onSettled?.(
          void 0,
          f,
          this.state.variables,
          this.state.context,
          this,
          s
        );
      } catch (d) {
        Promise.reject(d);
      }
      try {
        await this.options.onSettled?.(void 0, f, e, this.state.context, s);
      } catch (d) {
        Promise.reject(d);
      }
      throw (this.#i({ type: "error", error: f }), f);
    } finally {
      this.#e.runNext(this);
    }
  }
  #i(e) {
    const i = (s) => {
      switch (e.type) {
        case "failed":
          return { ...s, failureCount: e.failureCount, failureReason: e.error };
        case "pause":
          return { ...s, isPaused: !0 };
        case "continue":
          return { ...s, isPaused: !1 };
        case "pending":
          return {
            ...s,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: e.isPaused,
            status: "pending",
            variables: e.variables,
            submittedAt: Date.now(),
          };
        case "success":
          return {
            ...s,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: "success",
            isPaused: !1,
          };
        case "error":
          return {
            ...s,
            data: void 0,
            error: e.error,
            failureCount: s.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: "error",
          };
      }
    };
    (this.state = i(this.state)),
      he.batch(() => {
        this.#n.forEach((s) => {
          s.onMutationUpdate(e);
        }),
          this.#e.notify({ mutation: this, type: "updated", action: e });
      });
  }
};
function mE() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var pE = class extends gl {
  constructor(e = {}) {
    super(),
      (this.config = e),
      (this.#t = new Set()),
      (this.#n = new Map()),
      (this.#e = 0);
  }
  #t;
  #n;
  #e;
  build(e, i, s) {
    const o = new hE({
      client: e,
      mutationCache: this,
      mutationId: ++this.#e,
      options: e.defaultMutationOptions(i),
      state: s,
    });
    return this.add(o), o;
  }
  add(e) {
    this.#t.add(e);
    const i = Vo(e);
    if (typeof i == "string") {
      const s = this.#n.get(i);
      s ? s.push(e) : this.#n.set(i, [e]);
    }
    this.notify({ type: "added", mutation: e });
  }
  remove(e) {
    if (this.#t.delete(e)) {
      const i = Vo(e);
      if (typeof i == "string") {
        const s = this.#n.get(i);
        if (s)
          if (s.length > 1) {
            const o = s.indexOf(e);
            o !== -1 && s.splice(o, 1);
          } else s[0] === e && this.#n.delete(i);
      }
    }
    this.notify({ type: "removed", mutation: e });
  }
  canRun(e) {
    const i = Vo(e);
    if (typeof i == "string") {
      const o = this.#n.get(i)?.find((u) => u.state.status === "pending");
      return !o || o === e;
    } else return !0;
  }
  runNext(e) {
    const i = Vo(e);
    return typeof i == "string"
      ? this.#n
          .get(i)
          ?.find((o) => o !== e && o.state.isPaused)
          ?.continue() ?? Promise.resolve()
      : Promise.resolve();
  }
  clear() {
    he.batch(() => {
      this.#t.forEach((e) => {
        this.notify({ type: "removed", mutation: e });
      }),
        this.#t.clear(),
        this.#n.clear();
    });
  }
  getAll() {
    return Array.from(this.#t);
  }
  find(e) {
    const i = { exact: !0, ...e };
    return this.getAll().find((s) => mg(i, s));
  }
  findAll(e = {}) {
    return this.getAll().filter((i) => mg(e, i));
  }
  notify(e) {
    he.batch(() => {
      this.listeners.forEach((i) => {
        i(e);
      });
    });
  }
  resumePausedMutations() {
    const e = this.getAll().filter((i) => i.state.isPaused);
    return he.batch(() => Promise.all(e.map((i) => i.continue().catch($e))));
  }
};
function Vo(e) {
  return e.options.scope?.id;
}
var yE = class extends gl {
    constructor(e = {}) {
      super(), (this.config = e), (this.#t = new Map());
    }
    #t;
    build(e, i, s) {
      const o = i.queryKey,
        u = i.queryHash ?? ud(o, i);
      let f = this.get(u);
      return (
        f ||
          ((f = new cE({
            client: e,
            queryKey: o,
            queryHash: u,
            options: e.defaultQueryOptions(i),
            state: s,
            defaultOptions: e.getQueryDefaults(o),
          })),
          this.add(f)),
        f
      );
    }
    add(e) {
      this.#t.has(e.queryHash) ||
        (this.#t.set(e.queryHash, e), this.notify({ type: "added", query: e }));
    }
    remove(e) {
      const i = this.#t.get(e.queryHash);
      i &&
        (e.destroy(),
        i === e && this.#t.delete(e.queryHash),
        this.notify({ type: "removed", query: e }));
    }
    clear() {
      he.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#t.get(e);
    }
    getAll() {
      return [...this.#t.values()];
    }
    find(e) {
      const i = { exact: !0, ...e };
      return this.getAll().find((s) => hg(i, s));
    }
    findAll(e = {}) {
      const i = this.getAll();
      return Object.keys(e).length > 0 ? i.filter((s) => hg(e, s)) : i;
    }
    notify(e) {
      he.batch(() => {
        this.listeners.forEach((i) => {
          i(e);
        });
      });
    }
    onFocus() {
      he.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      he.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  gE = class {
    #t;
    #n;
    #e;
    #a;
    #i;
    #r;
    #o;
    #s;
    constructor(e = {}) {
      (this.#t = e.queryCache || new yE()),
        (this.#n = e.mutationCache || new pE()),
        (this.#e = e.defaultOptions || {}),
        (this.#a = new Map()),
        (this.#i = new Map()),
        (this.#r = 0);
    }
    mount() {
      this.#r++,
        this.#r === 1 &&
          ((this.#o = R0.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#t.onFocus());
          })),
          (this.#s = $o.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#t.onOnline());
          })));
    }
    unmount() {
      this.#r--,
        this.#r === 0 &&
          (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0));
    }
    isFetching(e) {
      return this.#t.findAll({ ...e, fetchStatus: "fetching" }).length;
    }
    isMutating(e) {
      return this.#n.findAll({ ...e, status: "pending" }).length;
    }
    getQueryData(e) {
      const i = this.defaultQueryOptions({ queryKey: e });
      return this.#t.get(i.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      const i = this.defaultQueryOptions(e),
        s = this.#t.build(this, i),
        o = s.state.data;
      return o === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale &&
            s.isStaleByTime(Ef(i.staleTime, s)) &&
            this.prefetchQuery(i),
          Promise.resolve(o));
    }
    getQueriesData(e) {
      return this.#t.findAll(e).map(({ queryKey: i, state: s }) => {
        const o = s.data;
        return [i, o];
      });
    }
    setQueryData(e, i, s) {
      const o = this.defaultQueryOptions({ queryKey: e }),
        f = this.#t.get(o.queryHash)?.state.data,
        d = QT(i, f);
      if (d !== void 0)
        return this.#t.build(this, o).setData(d, { ...s, manual: !0 });
    }
    setQueriesData(e, i, s) {
      return he.batch(() =>
        this.#t
          .findAll(e)
          .map(({ queryKey: o }) => [o, this.setQueryData(o, i, s)])
      );
    }
    getQueryState(e) {
      const i = this.defaultQueryOptions({ queryKey: e });
      return this.#t.get(i.queryHash)?.state;
    }
    removeQueries(e) {
      const i = this.#t;
      he.batch(() => {
        i.findAll(e).forEach((s) => {
          i.remove(s);
        });
      });
    }
    resetQueries(e, i) {
      const s = this.#t;
      return he.batch(
        () => (
          s.findAll(e).forEach((o) => {
            o.reset();
          }),
          this.refetchQueries({ type: "active", ...e }, i)
        )
      );
    }
    cancelQueries(e, i = {}) {
      const s = { revert: !0, ...i },
        o = he.batch(() => this.#t.findAll(e).map((u) => u.cancel(s)));
      return Promise.all(o).then($e).catch($e);
    }
    invalidateQueries(e, i = {}) {
      return he.batch(
        () => (
          this.#t.findAll(e).forEach((s) => {
            s.invalidate();
          }),
          e?.refetchType === "none"
            ? Promise.resolve()
            : this.refetchQueries(
                { ...e, type: e?.refetchType ?? e?.type ?? "active" },
                i
              )
        )
      );
    }
    refetchQueries(e, i = {}) {
      const s = { ...i, cancelRefetch: i.cancelRefetch ?? !0 },
        o = he.batch(() =>
          this.#t
            .findAll(e)
            .filter((u) => !u.isDisabled() && !u.isStatic())
            .map((u) => {
              let f = u.fetch(void 0, s);
              return (
                s.throwOnError || (f = f.catch($e)),
                u.state.fetchStatus === "paused" ? Promise.resolve() : f
              );
            })
        );
      return Promise.all(o).then($e);
    }
    fetchQuery(e) {
      const i = this.defaultQueryOptions(e);
      i.retry === void 0 && (i.retry = !1);
      const s = this.#t.build(this, i);
      return s.isStaleByTime(Ef(i.staleTime, s))
        ? s.fetch(i)
        : Promise.resolve(s.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then($e).catch($e);
    }
    fetchInfiniteQuery(e) {
      return (e.behavior = bg(e.pages)), this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then($e).catch($e);
    }
    ensureInfiniteQueryData(e) {
      return (e.behavior = bg(e.pages)), this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return $o.isOnline()
        ? this.#n.resumePausedMutations()
        : Promise.resolve();
    }
    getQueryCache() {
      return this.#t;
    }
    getMutationCache() {
      return this.#n;
    }
    getDefaultOptions() {
      return this.#e;
    }
    setDefaultOptions(e) {
      this.#e = e;
    }
    setQueryDefaults(e, i) {
      this.#a.set(ar(e), { queryKey: e, defaultOptions: i });
    }
    getQueryDefaults(e) {
      const i = [...this.#a.values()],
        s = {};
      return (
        i.forEach((o) => {
          sr(e, o.queryKey) && Object.assign(s, o.defaultOptions);
        }),
        s
      );
    }
    setMutationDefaults(e, i) {
      this.#i.set(ar(e), { mutationKey: e, defaultOptions: i });
    }
    getMutationDefaults(e) {
      const i = [...this.#i.values()],
        s = {};
      return (
        i.forEach((o) => {
          sr(e, o.mutationKey) && Object.assign(s, o.defaultOptions);
        }),
        s
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      const i = {
        ...this.#e.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0,
      };
      return (
        i.queryHash || (i.queryHash = ud(i.queryKey, i)),
        i.refetchOnReconnect === void 0 &&
          (i.refetchOnReconnect = i.networkMode !== "always"),
        i.throwOnError === void 0 && (i.throwOnError = !!i.suspense),
        !i.networkMode && i.persister && (i.networkMode = "offlineFirst"),
        i.queryFn === cd && (i.enabled = !1),
        i
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#e.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      this.#t.clear(), this.#n.clear();
    }
  },
  vE = E.createContext(void 0),
  bE = ({ client: e, children: i }) => (
    E.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    R.jsx(vE.Provider, { value: e, children: i })
  );
const xE = 1,
  SE = 1e6;
let Wc = 0;
function wE() {
  return (Wc = (Wc + 1) % Number.MAX_SAFE_INTEGER), Wc.toString();
}
const Jc = new Map(),
  Sg = (e) => {
    if (Jc.has(e)) return;
    const i = setTimeout(() => {
      Jc.delete(e), $s({ type: "REMOVE_TOAST", toastId: e });
    }, SE);
    Jc.set(e, i);
  },
  TE = (e, i) => {
    switch (i.type) {
      case "ADD_TOAST":
        return { ...e, toasts: [i.toast, ...e.toasts].slice(0, xE) };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map((s) =>
            s.id === i.toast.id ? { ...s, ...i.toast } : s
          ),
        };
      case "DISMISS_TOAST": {
        const { toastId: s } = i;
        return (
          s
            ? Sg(s)
            : e.toasts.forEach((o) => {
                Sg(o.id);
              }),
          {
            ...e,
            toasts: e.toasts.map((o) =>
              o.id === s || s === void 0 ? { ...o, open: !1 } : o
            ),
          }
        );
      }
      case "REMOVE_TOAST":
        return i.toastId === void 0
          ? { ...e, toasts: [] }
          : { ...e, toasts: e.toasts.filter((s) => s.id !== i.toastId) };
    }
  },
  Go = [];
let Yo = { toasts: [] };
function $s(e) {
  (Yo = TE(Yo, e)),
    Go.forEach((i) => {
      i(Yo);
    });
}
function EE({ ...e }) {
  const i = wE(),
    s = (u) => $s({ type: "UPDATE_TOAST", toast: { ...u, id: i } }),
    o = () => $s({ type: "DISMISS_TOAST", toastId: i });
  return (
    $s({
      type: "ADD_TOAST",
      toast: {
        ...e,
        id: i,
        open: !0,
        onOpenChange: (u) => {
          u || o();
        },
      },
    }),
    { id: i, dismiss: o, update: s }
  );
}
function AE() {
  const [e, i] = E.useState(Yo);
  return (
    E.useEffect(
      () => (
        Go.push(i),
        () => {
          const s = Go.indexOf(i);
          s > -1 && Go.splice(s, 1);
        }
      ),
      [e]
    ),
    {
      ...e,
      toast: EE,
      dismiss: (s) => $s({ type: "DISMISS_TOAST", toastId: s }),
    }
  );
}
var bl = d0();
const RE = f0(bl);
function Jt(e, i, { checkForDefaultPrevented: s = !0 } = {}) {
  return function (u) {
    if ((e?.(u), s === !1 || !u.defaultPrevented)) return i?.(u);
  };
}
function wg(e, i) {
  if (typeof e == "function") return e(i);
  e != null && (e.current = i);
}
function D0(...e) {
  return (i) => {
    let s = !1;
    const o = e.map((u) => {
      const f = wg(u, i);
      return !s && typeof f == "function" && (s = !0), f;
    });
    if (s)
      return () => {
        for (let u = 0; u < o.length; u++) {
          const f = o[u];
          typeof f == "function" ? f() : wg(e[u], null);
        }
      };
  };
}
function nn(...e) {
  return E.useCallback(D0(...e), e);
}
function xl(e, i = []) {
  let s = [];
  function o(f, d) {
    const h = E.createContext(d),
      m = s.length;
    s = [...s, d];
    const p = (v) => {
      const { scope: b, children: w, ...T } = v,
        C = b?.[e]?.[m] || h,
        M = E.useMemo(() => T, Object.values(T));
      return R.jsx(C.Provider, { value: M, children: w });
    };
    p.displayName = f + "Provider";
    function y(v, b) {
      const w = b?.[e]?.[m] || h,
        T = E.useContext(w);
      if (T) return T;
      if (d !== void 0) return d;
      throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return [p, y];
  }
  const u = () => {
    const f = s.map((d) => E.createContext(d));
    return function (h) {
      const m = h?.[e] || f;
      return E.useMemo(() => ({ [`__scope${e}`]: { ...h, [e]: m } }), [h, m]);
    };
  };
  return (u.scopeName = e), [o, CE(u, ...i)];
}
function CE(...e) {
  const i = e[0];
  if (e.length === 1) return i;
  const s = () => {
    const o = e.map((u) => ({ useScope: u(), scopeName: u.scopeName }));
    return function (f) {
      const d = o.reduce((h, { useScope: m, scopeName: p }) => {
        const v = m(f)[`__scope${p}`];
        return { ...h, ...v };
      }, {});
      return E.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    };
  };
  return (s.scopeName = i.scopeName), s;
}
function Cf(e) {
  const i = ME(e),
    s = E.forwardRef((o, u) => {
      const { children: f, ...d } = o,
        h = E.Children.toArray(f),
        m = h.find(DE);
      if (m) {
        const p = m.props.children,
          y = h.map((v) =>
            v === m
              ? E.Children.count(p) > 1
                ? E.Children.only(null)
                : E.isValidElement(p)
                ? p.props.children
                : null
              : v
          );
        return R.jsx(i, {
          ...d,
          ref: u,
          children: E.isValidElement(p) ? E.cloneElement(p, void 0, y) : null,
        });
      }
      return R.jsx(i, { ...d, ref: u, children: f });
    });
  return (s.displayName = `${e}.Slot`), s;
}
function ME(e) {
  const i = E.forwardRef((s, o) => {
    const { children: u, ...f } = s;
    if (E.isValidElement(u)) {
      const d = jE(u),
        h = NE(f, u.props);
      return (
        u.type !== E.Fragment && (h.ref = o ? D0(o, d) : d),
        E.cloneElement(u, h)
      );
    }
    return E.Children.count(u) > 1 ? E.Children.only(null) : null;
  });
  return (i.displayName = `${e}.SlotClone`), i;
}
var N0 = Symbol("radix.slottable");
function OE(e) {
  const i = ({ children: s }) => R.jsx(R.Fragment, { children: s });
  return (i.displayName = `${e}.Slottable`), (i.__radixId = N0), i;
}
function DE(e) {
  return (
    E.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === N0
  );
}
function NE(e, i) {
  const s = { ...i };
  for (const o in i) {
    const u = e[o],
      f = i[o];
    /^on[A-Z]/.test(o)
      ? u && f
        ? (s[o] = (...h) => {
            const m = f(...h);
            return u(...h), m;
          })
        : u && (s[o] = u)
      : o === "style"
      ? (s[o] = { ...u, ...f })
      : o === "className" && (s[o] = [u, f].filter(Boolean).join(" "));
  }
  return { ...e, ...s };
}
function jE(e) {
  let i = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    s = i && "isReactWarning" in i && i.isReactWarning;
  return s
    ? e.ref
    : ((i = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (s = i && "isReactWarning" in i && i.isReactWarning),
      s ? e.props.ref : e.props.ref || e.ref);
}
function _E(e) {
  const i = e + "CollectionProvider",
    [s, o] = xl(i),
    [u, f] = s(i, { collectionRef: { current: null }, itemMap: new Map() }),
    d = (C) => {
      const { scope: M, children: N } = C,
        z = de.useRef(null),
        j = de.useRef(new Map()).current;
      return R.jsx(u, { scope: M, itemMap: j, collectionRef: z, children: N });
    };
  d.displayName = i;
  const h = e + "CollectionSlot",
    m = Cf(h),
    p = de.forwardRef((C, M) => {
      const { scope: N, children: z } = C,
        j = f(h, N),
        B = nn(M, j.collectionRef);
      return R.jsx(m, { ref: B, children: z });
    });
  p.displayName = h;
  const y = e + "CollectionItemSlot",
    v = "data-radix-collection-item",
    b = Cf(y),
    w = de.forwardRef((C, M) => {
      const { scope: N, children: z, ...j } = C,
        B = de.useRef(null),
        U = nn(M, B),
        K = f(y, N);
      return (
        de.useEffect(
          () => (
            K.itemMap.set(B, { ref: B, ...j }),
            () => {
              K.itemMap.delete(B);
            }
          )
        ),
        R.jsx(b, { [v]: "", ref: U, children: z })
      );
    });
  w.displayName = y;
  function T(C) {
    const M = f(e + "CollectionConsumer", C);
    return de.useCallback(() => {
      const z = M.collectionRef.current;
      if (!z) return [];
      const j = Array.from(z.querySelectorAll(`[${v}]`));
      return Array.from(M.itemMap.values()).sort(
        (K, Z) => j.indexOf(K.ref.current) - j.indexOf(Z.ref.current)
      );
    }, [M.collectionRef, M.itemMap]);
  }
  return [{ Provider: d, Slot: p, ItemSlot: w }, T, o];
}
var VE = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  we = VE.reduce((e, i) => {
    const s = Cf(`Primitive.${i}`),
      o = E.forwardRef((u, f) => {
        const { asChild: d, ...h } = u,
          m = d ? s : i;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          R.jsx(m, { ...h, ref: f })
        );
      });
    return (o.displayName = `Primitive.${i}`), { ...e, [i]: o };
  }, {});
function j0(e, i) {
  e && bl.flushSync(() => e.dispatchEvent(i));
}
function pi(e) {
  const i = E.useRef(e);
  return (
    E.useEffect(() => {
      i.current = e;
    }),
    E.useMemo(
      () =>
        (...s) =>
          i.current?.(...s),
      []
    )
  );
}
function zE(e, i = globalThis?.document) {
  const s = pi(e);
  E.useEffect(() => {
    const o = (u) => {
      u.key === "Escape" && s(u);
    };
    return (
      i.addEventListener("keydown", o, { capture: !0 }),
      () => i.removeEventListener("keydown", o, { capture: !0 })
    );
  }, [s, i]);
}
var LE = "DismissableLayer",
  Mf = "dismissableLayer.update",
  PE = "dismissableLayer.pointerDownOutside",
  kE = "dismissableLayer.focusOutside",
  Tg,
  _0 = E.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  fd = E.forwardRef((e, i) => {
    const {
        disableOutsidePointerEvents: s = !1,
        onEscapeKeyDown: o,
        onPointerDownOutside: u,
        onFocusOutside: f,
        onInteractOutside: d,
        onDismiss: h,
        ...m
      } = e,
      p = E.useContext(_0),
      [y, v] = E.useState(null),
      b = y?.ownerDocument ?? globalThis?.document,
      [, w] = E.useState({}),
      T = nn(i, (Z) => v(Z)),
      C = Array.from(p.layers),
      [M] = [...p.layersWithOutsidePointerEventsDisabled].slice(-1),
      N = C.indexOf(M),
      z = y ? C.indexOf(y) : -1,
      j = p.layersWithOutsidePointerEventsDisabled.size > 0,
      B = z >= N,
      U = BE((Z) => {
        const H = Z.target,
          tt = [...p.branches].some((ut) => ut.contains(H));
        !B || tt || (u?.(Z), d?.(Z), Z.defaultPrevented || h?.());
      }, b),
      K = HE((Z) => {
        const H = Z.target;
        [...p.branches].some((ut) => ut.contains(H)) ||
          (f?.(Z), d?.(Z), Z.defaultPrevented || h?.());
      }, b);
    return (
      zE((Z) => {
        z === p.layers.size - 1 &&
          (o?.(Z), !Z.defaultPrevented && h && (Z.preventDefault(), h()));
      }, b),
      E.useEffect(() => {
        if (y)
          return (
            s &&
              (p.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Tg = b.body.style.pointerEvents),
                (b.body.style.pointerEvents = "none")),
              p.layersWithOutsidePointerEventsDisabled.add(y)),
            p.layers.add(y),
            Eg(),
            () => {
              s &&
                p.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (b.body.style.pointerEvents = Tg);
            }
          );
      }, [y, b, s, p]),
      E.useEffect(
        () => () => {
          y &&
            (p.layers.delete(y),
            p.layersWithOutsidePointerEventsDisabled.delete(y),
            Eg());
        },
        [y, p]
      ),
      E.useEffect(() => {
        const Z = () => w({});
        return (
          document.addEventListener(Mf, Z),
          () => document.removeEventListener(Mf, Z)
        );
      }, []),
      R.jsx(we.div, {
        ...m,
        ref: T,
        style: {
          pointerEvents: j ? (B ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: Jt(e.onFocusCapture, K.onFocusCapture),
        onBlurCapture: Jt(e.onBlurCapture, K.onBlurCapture),
        onPointerDownCapture: Jt(
          e.onPointerDownCapture,
          U.onPointerDownCapture
        ),
      })
    );
  });
fd.displayName = LE;
var UE = "DismissableLayerBranch",
  V0 = E.forwardRef((e, i) => {
    const s = E.useContext(_0),
      o = E.useRef(null),
      u = nn(i, o);
    return (
      E.useEffect(() => {
        const f = o.current;
        if (f)
          return (
            s.branches.add(f),
            () => {
              s.branches.delete(f);
            }
          );
      }, [s.branches]),
      R.jsx(we.div, { ...e, ref: u })
    );
  });
V0.displayName = UE;
function BE(e, i = globalThis?.document) {
  const s = pi(e),
    o = E.useRef(!1),
    u = E.useRef(() => {});
  return (
    E.useEffect(() => {
      const f = (h) => {
          if (h.target && !o.current) {
            let m = function () {
              z0(PE, s, p, { discrete: !0 });
            };
            const p = { originalEvent: h };
            h.pointerType === "touch"
              ? (i.removeEventListener("click", u.current),
                (u.current = m),
                i.addEventListener("click", u.current, { once: !0 }))
              : m();
          } else i.removeEventListener("click", u.current);
          o.current = !1;
        },
        d = window.setTimeout(() => {
          i.addEventListener("pointerdown", f);
        }, 0);
      return () => {
        window.clearTimeout(d),
          i.removeEventListener("pointerdown", f),
          i.removeEventListener("click", u.current);
      };
    }, [i, s]),
    { onPointerDownCapture: () => (o.current = !0) }
  );
}
function HE(e, i = globalThis?.document) {
  const s = pi(e),
    o = E.useRef(!1);
  return (
    E.useEffect(() => {
      const u = (f) => {
        f.target &&
          !o.current &&
          z0(kE, s, { originalEvent: f }, { discrete: !1 });
      };
      return (
        i.addEventListener("focusin", u),
        () => i.removeEventListener("focusin", u)
      );
    }, [i, s]),
    {
      onFocusCapture: () => (o.current = !0),
      onBlurCapture: () => (o.current = !1),
    }
  );
}
function Eg() {
  const e = new CustomEvent(Mf);
  document.dispatchEvent(e);
}
function z0(e, i, s, { discrete: o }) {
  const u = s.originalEvent.target,
    f = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: s });
  i && u.addEventListener(e, i, { once: !0 }),
    o ? j0(u, f) : u.dispatchEvent(f);
}
var qE = fd,
  GE = V0,
  yi = globalThis?.document ? E.useLayoutEffect : () => {},
  YE = "Portal",
  dd = E.forwardRef((e, i) => {
    const { container: s, ...o } = e,
      [u, f] = E.useState(!1);
    yi(() => f(!0), []);
    const d = s || (u && globalThis?.document?.body);
    return d ? RE.createPortal(R.jsx(we.div, { ...o, ref: i }), d) : null;
  });
dd.displayName = YE;
function FE(e, i) {
  return E.useReducer((s, o) => i[s][o] ?? s, e);
}
var Sl = (e) => {
  const { present: i, children: s } = e,
    o = XE(i),
    u =
      typeof s == "function" ? s({ present: o.isPresent }) : E.Children.only(s),
    f = nn(o.ref, KE(u));
  return typeof s == "function" || o.isPresent
    ? E.cloneElement(u, { ref: f })
    : null;
};
Sl.displayName = "Presence";
function XE(e) {
  const [i, s] = E.useState(),
    o = E.useRef(null),
    u = E.useRef(e),
    f = E.useRef("none"),
    d = e ? "mounted" : "unmounted",
    [h, m] = FE(d, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    E.useEffect(() => {
      const p = zo(o.current);
      f.current = h === "mounted" ? p : "none";
    }, [h]),
    yi(() => {
      const p = o.current,
        y = u.current;
      if (y !== e) {
        const b = f.current,
          w = zo(p);
        e
          ? m("MOUNT")
          : w === "none" || p?.display === "none"
          ? m("UNMOUNT")
          : m(y && b !== w ? "ANIMATION_OUT" : "UNMOUNT"),
          (u.current = e);
      }
    }, [e, m]),
    yi(() => {
      if (i) {
        let p;
        const y = i.ownerDocument.defaultView ?? window,
          v = (w) => {
            const C = zo(o.current).includes(CSS.escape(w.animationName));
            if (w.target === i && C && (m("ANIMATION_END"), !u.current)) {
              const M = i.style.animationFillMode;
              (i.style.animationFillMode = "forwards"),
                (p = y.setTimeout(() => {
                  i.style.animationFillMode === "forwards" &&
                    (i.style.animationFillMode = M);
                }));
            }
          },
          b = (w) => {
            w.target === i && (f.current = zo(o.current));
          };
        return (
          i.addEventListener("animationstart", b),
          i.addEventListener("animationcancel", v),
          i.addEventListener("animationend", v),
          () => {
            y.clearTimeout(p),
              i.removeEventListener("animationstart", b),
              i.removeEventListener("animationcancel", v),
              i.removeEventListener("animationend", v);
          }
        );
      } else m("ANIMATION_END");
    }, [i, m]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(h),
      ref: E.useCallback((p) => {
        (o.current = p ? getComputedStyle(p) : null), s(p);
      }, []),
    }
  );
}
function zo(e) {
  return e?.animationName || "none";
}
function KE(e) {
  let i = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    s = i && "isReactWarning" in i && i.isReactWarning;
  return s
    ? e.ref
    : ((i = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (s = i && "isReactWarning" in i && i.isReactWarning),
      s ? e.props.ref : e.props.ref || e.ref);
}
var QE = h0[" useInsertionEffect ".trim().toString()] || yi;
function ZE({ prop: e, defaultProp: i, onChange: s = () => {}, caller: o }) {
  const [u, f, d] = IE({ defaultProp: i, onChange: s }),
    h = e !== void 0,
    m = h ? e : u;
  {
    const y = E.useRef(e !== void 0);
    E.useEffect(() => {
      const v = y.current;
      v !== h &&
        console.warn(
          `${o} is changing from ${v ? "controlled" : "uncontrolled"} to ${
            h ? "controlled" : "uncontrolled"
          }. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        ),
        (y.current = h);
    }, [h, o]);
  }
  const p = E.useCallback(
    (y) => {
      if (h) {
        const v = WE(y) ? y(e) : y;
        v !== e && d.current?.(v);
      } else f(y);
    },
    [h, e, f, d]
  );
  return [m, p];
}
function IE({ defaultProp: e, onChange: i }) {
  const [s, o] = E.useState(e),
    u = E.useRef(s),
    f = E.useRef(i);
  return (
    QE(() => {
      f.current = i;
    }, [i]),
    E.useEffect(() => {
      u.current !== s && (f.current?.(s), (u.current = s));
    }, [s, u]),
    [s, o, f]
  );
}
function WE(e) {
  return typeof e == "function";
}
var JE = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal",
  }),
  $E = "VisuallyHidden",
  wl = E.forwardRef((e, i) =>
    R.jsx(we.span, { ...e, ref: i, style: { ...JE, ...e.style } })
  );
wl.displayName = $E;
var tA = wl,
  hd = "ToastProvider",
  [md, eA, nA] = _E("Toast"),
  [L0] = xl("Toast", [nA]),
  [iA, Tl] = L0(hd),
  P0 = (e) => {
    const {
        __scopeToast: i,
        label: s = "Notification",
        duration: o = 5e3,
        swipeDirection: u = "right",
        swipeThreshold: f = 50,
        children: d,
      } = e,
      [h, m] = E.useState(null),
      [p, y] = E.useState(0),
      v = E.useRef(!1),
      b = E.useRef(!1);
    return (
      s.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${hd}\`. Expected non-empty \`string\`.`
        ),
      R.jsx(md.Provider, {
        scope: i,
        children: R.jsx(iA, {
          scope: i,
          label: s,
          duration: o,
          swipeDirection: u,
          swipeThreshold: f,
          toastCount: p,
          viewport: h,
          onViewportChange: m,
          onToastAdd: E.useCallback(() => y((w) => w + 1), []),
          onToastRemove: E.useCallback(() => y((w) => w - 1), []),
          isFocusedToastEscapeKeyDownRef: v,
          isClosePausedRef: b,
          children: d,
        }),
      })
    );
  };
P0.displayName = hd;
var k0 = "ToastViewport",
  aA = ["F8"],
  Of = "toast.viewportPause",
  Df = "toast.viewportResume",
  U0 = E.forwardRef((e, i) => {
    const {
        __scopeToast: s,
        hotkey: o = aA,
        label: u = "Notifications ({hotkey})",
        ...f
      } = e,
      d = Tl(k0, s),
      h = eA(s),
      m = E.useRef(null),
      p = E.useRef(null),
      y = E.useRef(null),
      v = E.useRef(null),
      b = nn(i, v, d.onViewportChange),
      w = o.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      T = d.toastCount > 0;
    E.useEffect(() => {
      const M = (N) => {
        o.length !== 0 &&
          o.every((j) => N[j] || N.code === j) &&
          v.current?.focus();
      };
      return (
        document.addEventListener("keydown", M),
        () => document.removeEventListener("keydown", M)
      );
    }, [o]),
      E.useEffect(() => {
        const M = m.current,
          N = v.current;
        if (T && M && N) {
          const z = () => {
              if (!d.isClosePausedRef.current) {
                const K = new CustomEvent(Of);
                N.dispatchEvent(K), (d.isClosePausedRef.current = !0);
              }
            },
            j = () => {
              if (d.isClosePausedRef.current) {
                const K = new CustomEvent(Df);
                N.dispatchEvent(K), (d.isClosePausedRef.current = !1);
              }
            },
            B = (K) => {
              !M.contains(K.relatedTarget) && j();
            },
            U = () => {
              M.contains(document.activeElement) || j();
            };
          return (
            M.addEventListener("focusin", z),
            M.addEventListener("focusout", B),
            M.addEventListener("pointermove", z),
            M.addEventListener("pointerleave", U),
            window.addEventListener("blur", z),
            window.addEventListener("focus", j),
            () => {
              M.removeEventListener("focusin", z),
                M.removeEventListener("focusout", B),
                M.removeEventListener("pointermove", z),
                M.removeEventListener("pointerleave", U),
                window.removeEventListener("blur", z),
                window.removeEventListener("focus", j);
            }
          );
        }
      }, [T, d.isClosePausedRef]);
    const C = E.useCallback(
      ({ tabbingDirection: M }) => {
        const z = h().map((j) => {
          const B = j.ref.current,
            U = [B, ...gA(B)];
          return M === "forwards" ? U : U.reverse();
        });
        return (M === "forwards" ? z.reverse() : z).flat();
      },
      [h]
    );
    return (
      E.useEffect(() => {
        const M = v.current;
        if (M) {
          const N = (z) => {
            const j = z.altKey || z.ctrlKey || z.metaKey;
            if (z.key === "Tab" && !j) {
              const U = document.activeElement,
                K = z.shiftKey;
              if (z.target === M && K) {
                p.current?.focus();
                return;
              }
              const tt = C({ tabbingDirection: K ? "backwards" : "forwards" }),
                ut = tt.findIndex((yt) => yt === U);
              $c(tt.slice(ut + 1))
                ? z.preventDefault()
                : K
                ? p.current?.focus()
                : y.current?.focus();
            }
          };
          return (
            M.addEventListener("keydown", N),
            () => M.removeEventListener("keydown", N)
          );
        }
      }, [h, C]),
      R.jsxs(GE, {
        ref: m,
        role: "region",
        "aria-label": u.replace("{hotkey}", w),
        tabIndex: -1,
        style: { pointerEvents: T ? void 0 : "none" },
        children: [
          T &&
            R.jsx(Nf, {
              ref: p,
              onFocusFromOutsideViewport: () => {
                const M = C({ tabbingDirection: "forwards" });
                $c(M);
              },
            }),
          R.jsx(md.Slot, {
            scope: s,
            children: R.jsx(we.ol, { tabIndex: -1, ...f, ref: b }),
          }),
          T &&
            R.jsx(Nf, {
              ref: y,
              onFocusFromOutsideViewport: () => {
                const M = C({ tabbingDirection: "backwards" });
                $c(M);
              },
            }),
        ],
      })
    );
  });
U0.displayName = k0;
var B0 = "ToastFocusProxy",
  Nf = E.forwardRef((e, i) => {
    const { __scopeToast: s, onFocusFromOutsideViewport: o, ...u } = e,
      f = Tl(B0, s);
    return R.jsx(wl, {
      tabIndex: 0,
      ...u,
      ref: i,
      style: { position: "fixed" },
      onFocus: (d) => {
        const h = d.relatedTarget;
        !f.viewport?.contains(h) && o();
      },
    });
  });
Nf.displayName = B0;
var dr = "Toast",
  sA = "toast.swipeStart",
  rA = "toast.swipeMove",
  oA = "toast.swipeCancel",
  lA = "toast.swipeEnd",
  H0 = E.forwardRef((e, i) => {
    const { forceMount: s, open: o, defaultOpen: u, onOpenChange: f, ...d } = e,
      [h, m] = ZE({ prop: o, defaultProp: u ?? !0, onChange: f, caller: dr });
    return R.jsx(Sl, {
      present: s || h,
      children: R.jsx(fA, {
        open: h,
        ...d,
        ref: i,
        onClose: () => m(!1),
        onPause: pi(e.onPause),
        onResume: pi(e.onResume),
        onSwipeStart: Jt(e.onSwipeStart, (p) => {
          p.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: Jt(e.onSwipeMove, (p) => {
          const { x: y, y: v } = p.detail.delta;
          p.currentTarget.setAttribute("data-swipe", "move"),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-x",
              `${y}px`
            ),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-y",
              `${v}px`
            );
        }),
        onSwipeCancel: Jt(e.onSwipeCancel, (p) => {
          p.currentTarget.setAttribute("data-swipe", "cancel"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: Jt(e.onSwipeEnd, (p) => {
          const { x: y, y: v } = p.detail.delta;
          p.currentTarget.setAttribute("data-swipe", "end"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-x",
              `${y}px`
            ),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-y",
              `${v}px`
            ),
            m(!1);
        }),
      }),
    });
  });
H0.displayName = dr;
var [uA, cA] = L0(dr, { onClose() {} }),
  fA = E.forwardRef((e, i) => {
    const {
        __scopeToast: s,
        type: o = "foreground",
        duration: u,
        open: f,
        onClose: d,
        onEscapeKeyDown: h,
        onPause: m,
        onResume: p,
        onSwipeStart: y,
        onSwipeMove: v,
        onSwipeCancel: b,
        onSwipeEnd: w,
        ...T
      } = e,
      C = Tl(dr, s),
      [M, N] = E.useState(null),
      z = nn(i, (J) => N(J)),
      j = E.useRef(null),
      B = E.useRef(null),
      U = u || C.duration,
      K = E.useRef(0),
      Z = E.useRef(U),
      H = E.useRef(0),
      { onToastAdd: tt, onToastRemove: ut } = C,
      yt = pi(() => {
        M?.contains(document.activeElement) && C.viewport?.focus(), d();
      }),
      ht = E.useCallback(
        (J) => {
          !J ||
            J === 1 / 0 ||
            (window.clearTimeout(H.current),
            (K.current = new Date().getTime()),
            (H.current = window.setTimeout(yt, J)));
        },
        [yt]
      );
    E.useEffect(() => {
      const J = C.viewport;
      if (J) {
        const ct = () => {
            ht(Z.current), p?.();
          },
          _ = () => {
            const Q = new Date().getTime() - K.current;
            (Z.current = Z.current - Q), window.clearTimeout(H.current), m?.();
          };
        return (
          J.addEventListener(Of, _),
          J.addEventListener(Df, ct),
          () => {
            J.removeEventListener(Of, _), J.removeEventListener(Df, ct);
          }
        );
      }
    }, [C.viewport, U, m, p, ht]),
      E.useEffect(() => {
        f && !C.isClosePausedRef.current && ht(U);
      }, [f, U, C.isClosePausedRef, ht]),
      E.useEffect(() => (tt(), () => ut()), [tt, ut]);
    const wt = E.useMemo(() => (M ? Q0(M) : null), [M]);
    return C.viewport
      ? R.jsxs(R.Fragment, {
          children: [
            wt &&
              R.jsx(dA, {
                __scopeToast: s,
                role: "status",
                "aria-live": o === "foreground" ? "assertive" : "polite",
                children: wt,
              }),
            R.jsx(uA, {
              scope: s,
              onClose: yt,
              children: bl.createPortal(
                R.jsx(md.ItemSlot, {
                  scope: s,
                  children: R.jsx(qE, {
                    asChild: !0,
                    onEscapeKeyDown: Jt(h, () => {
                      C.isFocusedToastEscapeKeyDownRef.current || yt(),
                        (C.isFocusedToastEscapeKeyDownRef.current = !1);
                    }),
                    children: R.jsx(we.li, {
                      tabIndex: 0,
                      "data-state": f ? "open" : "closed",
                      "data-swipe-direction": C.swipeDirection,
                      ...T,
                      ref: z,
                      style: {
                        userSelect: "none",
                        touchAction: "none",
                        ...e.style,
                      },
                      onKeyDown: Jt(e.onKeyDown, (J) => {
                        J.key === "Escape" &&
                          (h?.(J.nativeEvent),
                          J.nativeEvent.defaultPrevented ||
                            ((C.isFocusedToastEscapeKeyDownRef.current = !0),
                            yt()));
                      }),
                      onPointerDown: Jt(e.onPointerDown, (J) => {
                        J.button === 0 &&
                          (j.current = { x: J.clientX, y: J.clientY });
                      }),
                      onPointerMove: Jt(e.onPointerMove, (J) => {
                        if (!j.current) return;
                        const ct = J.clientX - j.current.x,
                          _ = J.clientY - j.current.y,
                          Q = !!B.current,
                          F = ["left", "right"].includes(C.swipeDirection),
                          $ = ["left", "up"].includes(C.swipeDirection)
                            ? Math.min
                            : Math.max,
                          S = F ? $(0, ct) : 0,
                          G = F ? 0 : $(0, _),
                          W = J.pointerType === "touch" ? 10 : 2,
                          I = { x: S, y: G },
                          rt = { originalEvent: J, delta: I };
                        Q
                          ? ((B.current = I), Lo(rA, v, rt, { discrete: !1 }))
                          : Ag(I, C.swipeDirection, W)
                          ? ((B.current = I),
                            Lo(sA, y, rt, { discrete: !1 }),
                            J.target.setPointerCapture(J.pointerId))
                          : (Math.abs(ct) > W || Math.abs(_) > W) &&
                            (j.current = null);
                      }),
                      onPointerUp: Jt(e.onPointerUp, (J) => {
                        const ct = B.current,
                          _ = J.target;
                        if (
                          (_.hasPointerCapture(J.pointerId) &&
                            _.releasePointerCapture(J.pointerId),
                          (B.current = null),
                          (j.current = null),
                          ct)
                        ) {
                          const Q = J.currentTarget,
                            F = { originalEvent: J, delta: ct };
                          Ag(ct, C.swipeDirection, C.swipeThreshold)
                            ? Lo(lA, w, F, { discrete: !0 })
                            : Lo(oA, b, F, { discrete: !0 }),
                            Q.addEventListener(
                              "click",
                              ($) => $.preventDefault(),
                              { once: !0 }
                            );
                        }
                      }),
                    }),
                  }),
                }),
                C.viewport
              ),
            }),
          ],
        })
      : null;
  }),
  dA = (e) => {
    const { __scopeToast: i, children: s, ...o } = e,
      u = Tl(dr, i),
      [f, d] = E.useState(!1),
      [h, m] = E.useState(!1);
    return (
      pA(() => d(!0)),
      E.useEffect(() => {
        const p = window.setTimeout(() => m(!0), 1e3);
        return () => window.clearTimeout(p);
      }, []),
      h
        ? null
        : R.jsx(dd, {
            asChild: !0,
            children: R.jsx(wl, {
              ...o,
              children:
                f && R.jsxs(R.Fragment, { children: [u.label, " ", s] }),
            }),
          })
    );
  },
  hA = "ToastTitle",
  q0 = E.forwardRef((e, i) => {
    const { __scopeToast: s, ...o } = e;
    return R.jsx(we.div, { ...o, ref: i });
  });
q0.displayName = hA;
var mA = "ToastDescription",
  G0 = E.forwardRef((e, i) => {
    const { __scopeToast: s, ...o } = e;
    return R.jsx(we.div, { ...o, ref: i });
  });
G0.displayName = mA;
var Y0 = "ToastAction",
  F0 = E.forwardRef((e, i) => {
    const { altText: s, ...o } = e;
    return s.trim()
      ? R.jsx(K0, {
          altText: s,
          asChild: !0,
          children: R.jsx(pd, { ...o, ref: i }),
        })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${Y0}\`. Expected non-empty \`string\`.`
        ),
        null);
  });
F0.displayName = Y0;
var X0 = "ToastClose",
  pd = E.forwardRef((e, i) => {
    const { __scopeToast: s, ...o } = e,
      u = cA(X0, s);
    return R.jsx(K0, {
      asChild: !0,
      children: R.jsx(we.button, {
        type: "button",
        ...o,
        ref: i,
        onClick: Jt(e.onClick, u.onClose),
      }),
    });
  });
pd.displayName = X0;
var K0 = E.forwardRef((e, i) => {
  const { __scopeToast: s, altText: o, ...u } = e;
  return R.jsx(we.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": o || void 0,
    ...u,
    ref: i,
  });
});
function Q0(e) {
  const i = [];
  return (
    Array.from(e.childNodes).forEach((o) => {
      if (
        (o.nodeType === o.TEXT_NODE && o.textContent && i.push(o.textContent),
        yA(o))
      ) {
        const u = o.ariaHidden || o.hidden || o.style.display === "none",
          f = o.dataset.radixToastAnnounceExclude === "";
        if (!u)
          if (f) {
            const d = o.dataset.radixToastAnnounceAlt;
            d && i.push(d);
          } else i.push(...Q0(o));
      }
    }),
    i
  );
}
function Lo(e, i, s, { discrete: o }) {
  const u = s.originalEvent.currentTarget,
    f = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: s });
  i && u.addEventListener(e, i, { once: !0 }),
    o ? j0(u, f) : u.dispatchEvent(f);
}
var Ag = (e, i, s = 0) => {
  const o = Math.abs(e.x),
    u = Math.abs(e.y),
    f = o > u;
  return i === "left" || i === "right" ? f && o > s : !f && u > s;
};
function pA(e = () => {}) {
  const i = pi(e);
  yi(() => {
    let s = 0,
      o = 0;
    return (
      (s = window.requestAnimationFrame(
        () => (o = window.requestAnimationFrame(i))
      )),
      () => {
        window.cancelAnimationFrame(s), window.cancelAnimationFrame(o);
      }
    );
  }, [i]);
}
function yA(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function gA(e) {
  const i = [],
    s = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (o) => {
        const u = o.tagName === "INPUT" && o.type === "hidden";
        return o.disabled || o.hidden || u
          ? NodeFilter.FILTER_SKIP
          : o.tabIndex >= 0
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
  for (; s.nextNode(); ) i.push(s.currentNode);
  return i;
}
function $c(e) {
  const i = document.activeElement;
  return e.some((s) =>
    s === i ? !0 : (s.focus(), document.activeElement !== i)
  );
}
var vA = P0,
  Z0 = U0,
  I0 = H0,
  W0 = q0,
  J0 = G0,
  $0 = F0,
  tb = pd;
function eb(e) {
  var i,
    s,
    o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var u = e.length;
      for (i = 0; i < u; i++)
        e[i] && (s = eb(e[i])) && (o && (o += " "), (o += s));
    } else for (s in e) e[s] && (o && (o += " "), (o += s));
  return o;
}
function nb() {
  for (var e, i, s = 0, o = "", u = arguments.length; s < u; s++)
    (e = arguments[s]) && (i = eb(e)) && (o && (o += " "), (o += i));
  return o;
}
const Rg = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  Cg = nb,
  ib = (e, i) => (s) => {
    var o;
    if (i?.variants == null) return Cg(e, s?.class, s?.className);
    const { variants: u, defaultVariants: f } = i,
      d = Object.keys(u).map((p) => {
        const y = s?.[p],
          v = f?.[p];
        if (y === null) return null;
        const b = Rg(y) || Rg(v);
        return u[p][b];
      }),
      h =
        s &&
        Object.entries(s).reduce((p, y) => {
          let [v, b] = y;
          return b === void 0 || (p[v] = b), p;
        }, {}),
      m =
        i == null || (o = i.compoundVariants) === null || o === void 0
          ? void 0
          : o.reduce((p, y) => {
              let { class: v, className: b, ...w } = y;
              return Object.entries(w).every((T) => {
                let [C, M] = T;
                return Array.isArray(M)
                  ? M.includes({ ...f, ...h }[C])
                  : { ...f, ...h }[C] === M;
              })
                ? [...p, v, b]
                : p;
            }, []);
    return Cg(e, d, m, s?.class, s?.className);
  };
const bA = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  xA = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (i, s, o) =>
      o ? o.toUpperCase() : s.toLowerCase()
    ),
  Mg = (e) => {
    const i = xA(e);
    return i.charAt(0).toUpperCase() + i.slice(1);
  },
  ab = (...e) =>
    e
      .filter((i, s, o) => !!i && i.trim() !== "" && o.indexOf(i) === s)
      .join(" ")
      .trim(),
  SA = (e) => {
    for (const i in e)
      if (i.startsWith("aria-") || i === "role" || i === "title") return !0;
  };
var wA = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const TA = E.forwardRef(
  (
    {
      color: e = "currentColor",
      size: i = 24,
      strokeWidth: s = 2,
      absoluteStrokeWidth: o,
      className: u = "",
      children: f,
      iconNode: d,
      ...h
    },
    m
  ) =>
    E.createElement(
      "svg",
      {
        ref: m,
        ...wA,
        width: i,
        height: i,
        stroke: e,
        strokeWidth: o ? (Number(s) * 24) / Number(i) : s,
        className: ab("lucide", u),
        ...(!f && !SA(h) && { "aria-hidden": "true" }),
        ...h,
      },
      [
        ...d.map(([p, y]) => E.createElement(p, y)),
        ...(Array.isArray(f) ? f : [f]),
      ]
    )
);
const Fa = (e, i) => {
  const s = E.forwardRef(({ className: o, ...u }, f) =>
    E.createElement(TA, {
      ref: f,
      iconNode: i,
      className: ab(`lucide-${bA(Mg(e))}`, `lucide-${e}`, o),
      ...u,
    })
  );
  return (s.displayName = Mg(e)), s;
};
const EA = [
    ["path", { d: "M5 21v-6", key: "1hz6c0" }],
    ["path", { d: "M12 21V3", key: "1lcnhd" }],
    ["path", { d: "M19 21V9", key: "unv183" }],
  ],
  AA = Fa("chart-no-axes-column", EA);
const RA = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  CA = Fa("check", RA);
const MA = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
  ],
  OA = Fa("circle-alert", MA);
const DA = [
    [
      "rect",
      {
        width: "14",
        height: "14",
        x: "8",
        y: "8",
        rx: "2",
        ry: "2",
        key: "17jyea",
      },
    ],
    [
      "path",
      {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
        key: "zix9uf",
      },
    ],
  ],
  NA = Fa("copy", DA);
const jA = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ],
  _A = Fa("search", jA);
const VA = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  zA = Fa("x", VA),
  LA = (e, i) => {
    const s = new Array(e.length + i.length);
    for (let o = 0; o < e.length; o++) s[o] = e[o];
    for (let o = 0; o < i.length; o++) s[e.length + o] = i[o];
    return s;
  },
  PA = (e, i) => ({ classGroupId: e, validator: i }),
  sb = (e = new Map(), i = null, s) => ({
    nextPart: e,
    validators: i,
    classGroupId: s,
  }),
  tl = "-",
  Og = [],
  kA = "arbitrary..",
  UA = (e) => {
    const i = HA(e),
      { conflictingClassGroups: s, conflictingClassGroupModifiers: o } = e;
    return {
      getClassGroupId: (d) => {
        if (d.startsWith("[") && d.endsWith("]")) return BA(d);
        const h = d.split(tl),
          m = h[0] === "" && h.length > 1 ? 1 : 0;
        return rb(h, m, i);
      },
      getConflictingClassGroupIds: (d, h) => {
        if (h) {
          const m = o[d],
            p = s[d];
          return m ? (p ? LA(p, m) : m) : p || Og;
        }
        return s[d] || Og;
      },
    };
  },
  rb = (e, i, s) => {
    if (e.length - i === 0) return s.classGroupId;
    const u = e[i],
      f = s.nextPart.get(u);
    if (f) {
      const p = rb(e, i + 1, f);
      if (p) return p;
    }
    const d = s.validators;
    if (d === null) return;
    const h = i === 0 ? e.join(tl) : e.slice(i).join(tl),
      m = d.length;
    for (let p = 0; p < m; p++) {
      const y = d[p];
      if (y.validator(h)) return y.classGroupId;
    }
  },
  BA = (e) =>
    e.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const i = e.slice(1, -1),
            s = i.indexOf(":"),
            o = i.slice(0, s);
          return o ? kA + o : void 0;
        })(),
  HA = (e) => {
    const { theme: i, classGroups: s } = e;
    return qA(s, i);
  },
  qA = (e, i) => {
    const s = sb();
    for (const o in e) {
      const u = e[o];
      yd(u, s, o, i);
    }
    return s;
  },
  yd = (e, i, s, o) => {
    const u = e.length;
    for (let f = 0; f < u; f++) {
      const d = e[f];
      GA(d, i, s, o);
    }
  },
  GA = (e, i, s, o) => {
    if (typeof e == "string") {
      YA(e, i, s);
      return;
    }
    if (typeof e == "function") {
      FA(e, i, s, o);
      return;
    }
    XA(e, i, s, o);
  },
  YA = (e, i, s) => {
    const o = e === "" ? i : ob(i, e);
    o.classGroupId = s;
  },
  FA = (e, i, s, o) => {
    if (KA(e)) {
      yd(e(o), i, s, o);
      return;
    }
    i.validators === null && (i.validators = []), i.validators.push(PA(s, e));
  },
  XA = (e, i, s, o) => {
    const u = Object.entries(e),
      f = u.length;
    for (let d = 0; d < f; d++) {
      const [h, m] = u[d];
      yd(m, ob(i, h), s, o);
    }
  },
  ob = (e, i) => {
    let s = e;
    const o = i.split(tl),
      u = o.length;
    for (let f = 0; f < u; f++) {
      const d = o[f];
      let h = s.nextPart.get(d);
      h || ((h = sb()), s.nextPart.set(d, h)), (s = h);
    }
    return s;
  },
  KA = (e) => "isThemeGetter" in e && e.isThemeGetter === !0,
  QA = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let i = 0,
      s = Object.create(null),
      o = Object.create(null);
    const u = (f, d) => {
      (s[f] = d), i++, i > e && ((i = 0), (o = s), (s = Object.create(null)));
    };
    return {
      get(f) {
        let d = s[f];
        if (d !== void 0) return d;
        if ((d = o[f]) !== void 0) return u(f, d), d;
      },
      set(f, d) {
        f in s ? (s[f] = d) : u(f, d);
      },
    };
  },
  jf = "!",
  Dg = ":",
  ZA = [],
  Ng = (e, i, s, o, u) => ({
    modifiers: e,
    hasImportantModifier: i,
    baseClassName: s,
    maybePostfixModifierPosition: o,
    isExternal: u,
  }),
  IA = (e) => {
    const { prefix: i, experimentalParseClassName: s } = e;
    let o = (u) => {
      const f = [];
      let d = 0,
        h = 0,
        m = 0,
        p;
      const y = u.length;
      for (let C = 0; C < y; C++) {
        const M = u[C];
        if (d === 0 && h === 0) {
          if (M === Dg) {
            f.push(u.slice(m, C)), (m = C + 1);
            continue;
          }
          if (M === "/") {
            p = C;
            continue;
          }
        }
        M === "[" ? d++ : M === "]" ? d-- : M === "(" ? h++ : M === ")" && h--;
      }
      const v = f.length === 0 ? u : u.slice(m);
      let b = v,
        w = !1;
      v.endsWith(jf)
        ? ((b = v.slice(0, -1)), (w = !0))
        : v.startsWith(jf) && ((b = v.slice(1)), (w = !0));
      const T = p && p > m ? p - m : void 0;
      return Ng(f, w, b, T);
    };
    if (i) {
      const u = i + Dg,
        f = o;
      o = (d) =>
        d.startsWith(u) ? f(d.slice(u.length)) : Ng(ZA, !1, d, void 0, !0);
    }
    if (s) {
      const u = o;
      o = (f) => s({ className: f, parseClassName: u });
    }
    return o;
  },
  WA = (e) => {
    const i = new Map();
    return (
      e.orderSensitiveModifiers.forEach((s, o) => {
        i.set(s, 1e6 + o);
      }),
      (s) => {
        const o = [];
        let u = [];
        for (let f = 0; f < s.length; f++) {
          const d = s[f],
            h = d[0] === "[",
            m = i.has(d);
          h || m
            ? (u.length > 0 && (u.sort(), o.push(...u), (u = [])), o.push(d))
            : u.push(d);
        }
        return u.length > 0 && (u.sort(), o.push(...u)), o;
      }
    );
  },
  JA = (e) => ({
    cache: QA(e.cacheSize),
    parseClassName: IA(e),
    sortModifiers: WA(e),
    ...UA(e),
  }),
  $A = /\s+/,
  t2 = (e, i) => {
    const {
        parseClassName: s,
        getClassGroupId: o,
        getConflictingClassGroupIds: u,
        sortModifiers: f,
      } = i,
      d = [],
      h = e.trim().split($A);
    let m = "";
    for (let p = h.length - 1; p >= 0; p -= 1) {
      const y = h[p],
        {
          isExternal: v,
          modifiers: b,
          hasImportantModifier: w,
          baseClassName: T,
          maybePostfixModifierPosition: C,
        } = s(y);
      if (v) {
        m = y + (m.length > 0 ? " " + m : m);
        continue;
      }
      let M = !!C,
        N = o(M ? T.substring(0, C) : T);
      if (!N) {
        if (!M) {
          m = y + (m.length > 0 ? " " + m : m);
          continue;
        }
        if (((N = o(T)), !N)) {
          m = y + (m.length > 0 ? " " + m : m);
          continue;
        }
        M = !1;
      }
      const z = b.length === 0 ? "" : b.length === 1 ? b[0] : f(b).join(":"),
        j = w ? z + jf : z,
        B = j + N;
      if (d.indexOf(B) > -1) continue;
      d.push(B);
      const U = u(N, M);
      for (let K = 0; K < U.length; ++K) {
        const Z = U[K];
        d.push(j + Z);
      }
      m = y + (m.length > 0 ? " " + m : m);
    }
    return m;
  },
  e2 = (...e) => {
    let i = 0,
      s,
      o,
      u = "";
    for (; i < e.length; )
      (s = e[i++]) && (o = lb(s)) && (u && (u += " "), (u += o));
    return u;
  },
  lb = (e) => {
    if (typeof e == "string") return e;
    let i,
      s = "";
    for (let o = 0; o < e.length; o++)
      e[o] && (i = lb(e[o])) && (s && (s += " "), (s += i));
    return s;
  },
  n2 = (e, ...i) => {
    let s, o, u, f;
    const d = (m) => {
        const p = i.reduce((y, v) => v(y), e());
        return (s = JA(p)), (o = s.cache.get), (u = s.cache.set), (f = h), h(m);
      },
      h = (m) => {
        const p = o(m);
        if (p) return p;
        const y = t2(m, s);
        return u(m, y), y;
      };
    return (f = d), (...m) => f(e2(...m));
  },
  i2 = [],
  It = (e) => {
    const i = (s) => s[e] || i2;
    return (i.isThemeGetter = !0), i;
  },
  ub = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  cb = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  a2 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  s2 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  r2 =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  o2 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  l2 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  u2 =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  fi = (e) => a2.test(e),
  vt = (e) => !!e && !Number.isNaN(Number(e)),
  di = (e) => !!e && Number.isInteger(Number(e)),
  tf = (e) => e.endsWith("%") && vt(e.slice(0, -1)),
  Vn = (e) => s2.test(e),
  fb = () => !0,
  c2 = (e) => r2.test(e) && !o2.test(e),
  gd = () => !1,
  f2 = (e) => l2.test(e),
  d2 = (e) => u2.test(e),
  h2 = (e) => !nt(e) && !at(e),
  m2 = (e) => xi(e, mb, gd),
  nt = (e) => ub.test(e),
  Bi = (e) => xi(e, pb, c2),
  jg = (e) => xi(e, w2, vt),
  p2 = (e) => xi(e, gb, fb),
  y2 = (e) => xi(e, yb, gd),
  _g = (e) => xi(e, db, gd),
  g2 = (e) => xi(e, hb, d2),
  Po = (e) => xi(e, vb, f2),
  at = (e) => cb.test(e),
  Is = (e) => Qi(e, pb),
  v2 = (e) => Qi(e, yb),
  Vg = (e) => Qi(e, db),
  b2 = (e) => Qi(e, mb),
  x2 = (e) => Qi(e, hb),
  ko = (e) => Qi(e, vb, !0),
  S2 = (e) => Qi(e, gb, !0),
  xi = (e, i, s) => {
    const o = ub.exec(e);
    return o ? (o[1] ? i(o[1]) : s(o[2])) : !1;
  },
  Qi = (e, i, s = !1) => {
    const o = cb.exec(e);
    return o ? (o[1] ? i(o[1]) : s) : !1;
  },
  db = (e) => e === "position" || e === "percentage",
  hb = (e) => e === "image" || e === "url",
  mb = (e) => e === "length" || e === "size" || e === "bg-size",
  pb = (e) => e === "length",
  w2 = (e) => e === "number",
  yb = (e) => e === "family-name",
  gb = (e) => e === "number" || e === "weight",
  vb = (e) => e === "shadow",
  T2 = () => {
    const e = It("color"),
      i = It("font"),
      s = It("text"),
      o = It("font-weight"),
      u = It("tracking"),
      f = It("leading"),
      d = It("breakpoint"),
      h = It("container"),
      m = It("spacing"),
      p = It("radius"),
      y = It("shadow"),
      v = It("inset-shadow"),
      b = It("text-shadow"),
      w = It("drop-shadow"),
      T = It("blur"),
      C = It("perspective"),
      M = It("aspect"),
      N = It("ease"),
      z = It("animate"),
      j = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      B = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      U = () => [...B(), at, nt],
      K = () => ["auto", "hidden", "clip", "visible", "scroll"],
      Z = () => ["auto", "contain", "none"],
      H = () => [at, nt, m],
      tt = () => [fi, "full", "auto", ...H()],
      ut = () => [di, "none", "subgrid", at, nt],
      yt = () => ["auto", { span: ["full", di, at, nt] }, di, at, nt],
      ht = () => [di, "auto", at, nt],
      wt = () => ["auto", "min", "max", "fr", at, nt],
      J = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      ct = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      _ = () => ["auto", ...H()],
      Q = () => [
        fi,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...H(),
      ],
      F = () => [
        fi,
        "screen",
        "full",
        "dvw",
        "lvw",
        "svw",
        "min",
        "max",
        "fit",
        ...H(),
      ],
      $ = () => [
        fi,
        "screen",
        "full",
        "lh",
        "dvh",
        "lvh",
        "svh",
        "min",
        "max",
        "fit",
        ...H(),
      ],
      S = () => [e, at, nt],
      G = () => [...B(), Vg, _g, { position: [at, nt] }],
      W = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      I = () => ["auto", "cover", "contain", b2, m2, { size: [at, nt] }],
      rt = () => [tf, Is, Bi],
      ft = () => ["", "none", "full", p, at, nt],
      st = () => ["", vt, Is, Bi],
      Lt = () => ["solid", "dashed", "dotted", "double"],
      Rt = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      Ct = () => [vt, tf, Vg, _g],
      Un = () => ["", "none", T, at, nt],
      Ke = () => ["none", vt, at, nt],
      rn = () => ["none", vt, at, nt],
      ze = () => [vt, at, nt],
      Bn = () => [fi, "full", ...H()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [Vn],
        breakpoint: [Vn],
        color: [fb],
        container: [Vn],
        "drop-shadow": [Vn],
        ease: ["in", "out", "in-out"],
        font: [h2],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [Vn],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [Vn],
        shadow: [Vn],
        spacing: ["px", vt],
        text: [Vn],
        "text-shadow": [Vn],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", fi, nt, at, M] }],
        container: ["container"],
        columns: [{ columns: [vt, nt, at, h] }],
        "break-after": [{ "break-after": j() }],
        "break-before": [{ "break-before": j() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: U() }],
        overflow: [{ overflow: K() }],
        "overflow-x": [{ "overflow-x": K() }],
        "overflow-y": [{ "overflow-y": K() }],
        overscroll: [{ overscroll: Z() }],
        "overscroll-x": [{ "overscroll-x": Z() }],
        "overscroll-y": [{ "overscroll-y": Z() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: tt() }],
        "inset-x": [{ "inset-x": tt() }],
        "inset-y": [{ "inset-y": tt() }],
        start: [{ "inset-s": tt(), start: tt() }],
        end: [{ "inset-e": tt(), end: tt() }],
        "inset-bs": [{ "inset-bs": tt() }],
        "inset-be": [{ "inset-be": tt() }],
        top: [{ top: tt() }],
        right: [{ right: tt() }],
        bottom: [{ bottom: tt() }],
        left: [{ left: tt() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [di, "auto", at, nt] }],
        basis: [{ basis: [fi, "full", "auto", h, ...H()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [vt, fi, "auto", "initial", "none", nt] }],
        grow: [{ grow: ["", vt, at, nt] }],
        shrink: [{ shrink: ["", vt, at, nt] }],
        order: [{ order: [di, "first", "last", "none", at, nt] }],
        "grid-cols": [{ "grid-cols": ut() }],
        "col-start-end": [{ col: yt() }],
        "col-start": [{ "col-start": ht() }],
        "col-end": [{ "col-end": ht() }],
        "grid-rows": [{ "grid-rows": ut() }],
        "row-start-end": [{ row: yt() }],
        "row-start": [{ "row-start": ht() }],
        "row-end": [{ "row-end": ht() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": wt() }],
        "auto-rows": [{ "auto-rows": wt() }],
        gap: [{ gap: H() }],
        "gap-x": [{ "gap-x": H() }],
        "gap-y": [{ "gap-y": H() }],
        "justify-content": [{ justify: [...J(), "normal"] }],
        "justify-items": [{ "justify-items": [...ct(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...ct()] }],
        "align-content": [{ content: ["normal", ...J()] }],
        "align-items": [{ items: [...ct(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...ct(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": J() }],
        "place-items": [{ "place-items": [...ct(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...ct()] }],
        p: [{ p: H() }],
        px: [{ px: H() }],
        py: [{ py: H() }],
        ps: [{ ps: H() }],
        pe: [{ pe: H() }],
        pbs: [{ pbs: H() }],
        pbe: [{ pbe: H() }],
        pt: [{ pt: H() }],
        pr: [{ pr: H() }],
        pb: [{ pb: H() }],
        pl: [{ pl: H() }],
        m: [{ m: _() }],
        mx: [{ mx: _() }],
        my: [{ my: _() }],
        ms: [{ ms: _() }],
        me: [{ me: _() }],
        mbs: [{ mbs: _() }],
        mbe: [{ mbe: _() }],
        mt: [{ mt: _() }],
        mr: [{ mr: _() }],
        mb: [{ mb: _() }],
        ml: [{ ml: _() }],
        "space-x": [{ "space-x": H() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": H() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: Q() }],
        "inline-size": [{ inline: ["auto", ...F()] }],
        "min-inline-size": [{ "min-inline": ["auto", ...F()] }],
        "max-inline-size": [{ "max-inline": ["none", ...F()] }],
        "block-size": [{ block: ["auto", ...$()] }],
        "min-block-size": [{ "min-block": ["auto", ...$()] }],
        "max-block-size": [{ "max-block": ["none", ...$()] }],
        w: [{ w: [h, "screen", ...Q()] }],
        "min-w": [{ "min-w": [h, "screen", "none", ...Q()] }],
        "max-w": [
          { "max-w": [h, "screen", "none", "prose", { screen: [d] }, ...Q()] },
        ],
        h: [{ h: ["screen", "lh", ...Q()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...Q()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...Q()] }],
        "font-size": [{ text: ["base", s, Is, Bi] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [o, S2, p2] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              tf,
              nt,
            ],
          },
        ],
        "font-family": [{ font: [v2, y2, i] }],
        "font-features": [{ "font-features": [nt] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [u, at, nt] }],
        "line-clamp": [{ "line-clamp": [vt, "none", at, jg] }],
        leading: [{ leading: [f, ...H()] }],
        "list-image": [{ "list-image": ["none", at, nt] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", at, nt] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: S() }],
        "text-color": [{ text: S() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...Lt(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [vt, "from-font", "auto", at, Bi] },
        ],
        "text-decoration-color": [{ decoration: S() }],
        "underline-offset": [{ "underline-offset": [vt, "auto", at, nt] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: H() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              at,
              nt,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", at, nt] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: G() }],
        "bg-repeat": [{ bg: W() }],
        "bg-size": [{ bg: I() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  di,
                  at,
                  nt,
                ],
                radial: ["", at, nt],
                conic: [di, at, nt],
              },
              x2,
              g2,
            ],
          },
        ],
        "bg-color": [{ bg: S() }],
        "gradient-from-pos": [{ from: rt() }],
        "gradient-via-pos": [{ via: rt() }],
        "gradient-to-pos": [{ to: rt() }],
        "gradient-from": [{ from: S() }],
        "gradient-via": [{ via: S() }],
        "gradient-to": [{ to: S() }],
        rounded: [{ rounded: ft() }],
        "rounded-s": [{ "rounded-s": ft() }],
        "rounded-e": [{ "rounded-e": ft() }],
        "rounded-t": [{ "rounded-t": ft() }],
        "rounded-r": [{ "rounded-r": ft() }],
        "rounded-b": [{ "rounded-b": ft() }],
        "rounded-l": [{ "rounded-l": ft() }],
        "rounded-ss": [{ "rounded-ss": ft() }],
        "rounded-se": [{ "rounded-se": ft() }],
        "rounded-ee": [{ "rounded-ee": ft() }],
        "rounded-es": [{ "rounded-es": ft() }],
        "rounded-tl": [{ "rounded-tl": ft() }],
        "rounded-tr": [{ "rounded-tr": ft() }],
        "rounded-br": [{ "rounded-br": ft() }],
        "rounded-bl": [{ "rounded-bl": ft() }],
        "border-w": [{ border: st() }],
        "border-w-x": [{ "border-x": st() }],
        "border-w-y": [{ "border-y": st() }],
        "border-w-s": [{ "border-s": st() }],
        "border-w-e": [{ "border-e": st() }],
        "border-w-bs": [{ "border-bs": st() }],
        "border-w-be": [{ "border-be": st() }],
        "border-w-t": [{ "border-t": st() }],
        "border-w-r": [{ "border-r": st() }],
        "border-w-b": [{ "border-b": st() }],
        "border-w-l": [{ "border-l": st() }],
        "divide-x": [{ "divide-x": st() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": st() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...Lt(), "hidden", "none"] }],
        "divide-style": [{ divide: [...Lt(), "hidden", "none"] }],
        "border-color": [{ border: S() }],
        "border-color-x": [{ "border-x": S() }],
        "border-color-y": [{ "border-y": S() }],
        "border-color-s": [{ "border-s": S() }],
        "border-color-e": [{ "border-e": S() }],
        "border-color-bs": [{ "border-bs": S() }],
        "border-color-be": [{ "border-be": S() }],
        "border-color-t": [{ "border-t": S() }],
        "border-color-r": [{ "border-r": S() }],
        "border-color-b": [{ "border-b": S() }],
        "border-color-l": [{ "border-l": S() }],
        "divide-color": [{ divide: S() }],
        "outline-style": [{ outline: [...Lt(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [vt, at, nt] }],
        "outline-w": [{ outline: ["", vt, Is, Bi] }],
        "outline-color": [{ outline: S() }],
        shadow: [{ shadow: ["", "none", y, ko, Po] }],
        "shadow-color": [{ shadow: S() }],
        "inset-shadow": [{ "inset-shadow": ["none", v, ko, Po] }],
        "inset-shadow-color": [{ "inset-shadow": S() }],
        "ring-w": [{ ring: st() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: S() }],
        "ring-offset-w": [{ "ring-offset": [vt, Bi] }],
        "ring-offset-color": [{ "ring-offset": S() }],
        "inset-ring-w": [{ "inset-ring": st() }],
        "inset-ring-color": [{ "inset-ring": S() }],
        "text-shadow": [{ "text-shadow": ["none", b, ko, Po] }],
        "text-shadow-color": [{ "text-shadow": S() }],
        opacity: [{ opacity: [vt, at, nt] }],
        "mix-blend": [
          { "mix-blend": [...Rt(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": Rt() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [vt] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": Ct() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": Ct() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": S() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": S() }],
        "mask-image-t-from-pos": [{ "mask-t-from": Ct() }],
        "mask-image-t-to-pos": [{ "mask-t-to": Ct() }],
        "mask-image-t-from-color": [{ "mask-t-from": S() }],
        "mask-image-t-to-color": [{ "mask-t-to": S() }],
        "mask-image-r-from-pos": [{ "mask-r-from": Ct() }],
        "mask-image-r-to-pos": [{ "mask-r-to": Ct() }],
        "mask-image-r-from-color": [{ "mask-r-from": S() }],
        "mask-image-r-to-color": [{ "mask-r-to": S() }],
        "mask-image-b-from-pos": [{ "mask-b-from": Ct() }],
        "mask-image-b-to-pos": [{ "mask-b-to": Ct() }],
        "mask-image-b-from-color": [{ "mask-b-from": S() }],
        "mask-image-b-to-color": [{ "mask-b-to": S() }],
        "mask-image-l-from-pos": [{ "mask-l-from": Ct() }],
        "mask-image-l-to-pos": [{ "mask-l-to": Ct() }],
        "mask-image-l-from-color": [{ "mask-l-from": S() }],
        "mask-image-l-to-color": [{ "mask-l-to": S() }],
        "mask-image-x-from-pos": [{ "mask-x-from": Ct() }],
        "mask-image-x-to-pos": [{ "mask-x-to": Ct() }],
        "mask-image-x-from-color": [{ "mask-x-from": S() }],
        "mask-image-x-to-color": [{ "mask-x-to": S() }],
        "mask-image-y-from-pos": [{ "mask-y-from": Ct() }],
        "mask-image-y-to-pos": [{ "mask-y-to": Ct() }],
        "mask-image-y-from-color": [{ "mask-y-from": S() }],
        "mask-image-y-to-color": [{ "mask-y-to": S() }],
        "mask-image-radial": [{ "mask-radial": [at, nt] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": Ct() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": Ct() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": S() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": S() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": B() }],
        "mask-image-conic-pos": [{ "mask-conic": [vt] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": Ct() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": Ct() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": S() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": S() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: G() }],
        "mask-repeat": [{ mask: W() }],
        "mask-size": [{ mask: I() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", at, nt] }],
        filter: [{ filter: ["", "none", at, nt] }],
        blur: [{ blur: Un() }],
        brightness: [{ brightness: [vt, at, nt] }],
        contrast: [{ contrast: [vt, at, nt] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", w, ko, Po] }],
        "drop-shadow-color": [{ "drop-shadow": S() }],
        grayscale: [{ grayscale: ["", vt, at, nt] }],
        "hue-rotate": [{ "hue-rotate": [vt, at, nt] }],
        invert: [{ invert: ["", vt, at, nt] }],
        saturate: [{ saturate: [vt, at, nt] }],
        sepia: [{ sepia: ["", vt, at, nt] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", at, nt] }],
        "backdrop-blur": [{ "backdrop-blur": Un() }],
        "backdrop-brightness": [{ "backdrop-brightness": [vt, at, nt] }],
        "backdrop-contrast": [{ "backdrop-contrast": [vt, at, nt] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", vt, at, nt] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [vt, at, nt] }],
        "backdrop-invert": [{ "backdrop-invert": ["", vt, at, nt] }],
        "backdrop-opacity": [{ "backdrop-opacity": [vt, at, nt] }],
        "backdrop-saturate": [{ "backdrop-saturate": [vt, at, nt] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", vt, at, nt] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": H() }],
        "border-spacing-x": [{ "border-spacing-x": H() }],
        "border-spacing-y": [{ "border-spacing-y": H() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              at,
              nt,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [vt, "initial", at, nt] }],
        ease: [{ ease: ["linear", "initial", N, at, nt] }],
        delay: [{ delay: [vt, at, nt] }],
        animate: [{ animate: ["none", z, at, nt] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [C, at, nt] }],
        "perspective-origin": [{ "perspective-origin": U() }],
        rotate: [{ rotate: Ke() }],
        "rotate-x": [{ "rotate-x": Ke() }],
        "rotate-y": [{ "rotate-y": Ke() }],
        "rotate-z": [{ "rotate-z": Ke() }],
        scale: [{ scale: rn() }],
        "scale-x": [{ "scale-x": rn() }],
        "scale-y": [{ "scale-y": rn() }],
        "scale-z": [{ "scale-z": rn() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: ze() }],
        "skew-x": [{ "skew-x": ze() }],
        "skew-y": [{ "skew-y": ze() }],
        transform: [{ transform: [at, nt, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: U() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: Bn() }],
        "translate-x": [{ "translate-x": Bn() }],
        "translate-y": [{ "translate-y": Bn() }],
        "translate-z": [{ "translate-z": Bn() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: S() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: S() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              at,
              nt,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": H() }],
        "scroll-mx": [{ "scroll-mx": H() }],
        "scroll-my": [{ "scroll-my": H() }],
        "scroll-ms": [{ "scroll-ms": H() }],
        "scroll-me": [{ "scroll-me": H() }],
        "scroll-mbs": [{ "scroll-mbs": H() }],
        "scroll-mbe": [{ "scroll-mbe": H() }],
        "scroll-mt": [{ "scroll-mt": H() }],
        "scroll-mr": [{ "scroll-mr": H() }],
        "scroll-mb": [{ "scroll-mb": H() }],
        "scroll-ml": [{ "scroll-ml": H() }],
        "scroll-p": [{ "scroll-p": H() }],
        "scroll-px": [{ "scroll-px": H() }],
        "scroll-py": [{ "scroll-py": H() }],
        "scroll-ps": [{ "scroll-ps": H() }],
        "scroll-pe": [{ "scroll-pe": H() }],
        "scroll-pbs": [{ "scroll-pbs": H() }],
        "scroll-pbe": [{ "scroll-pbe": H() }],
        "scroll-pt": [{ "scroll-pt": H() }],
        "scroll-pr": [{ "scroll-pr": H() }],
        "scroll-pb": [{ "scroll-pb": H() }],
        "scroll-pl": [{ "scroll-pl": H() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          {
            "will-change": ["auto", "scroll", "contents", "transform", at, nt],
          },
        ],
        fill: [{ fill: ["none", ...S()] }],
        "stroke-w": [{ stroke: [vt, Is, Bi, jg] }],
        stroke: [{ stroke: ["none", ...S()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "inset-bs",
          "inset-be",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-bs",
          "border-w-be",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-bs",
          "border-color-be",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mbs",
          "scroll-mbe",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pbs",
          "scroll-pbe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  E2 = n2(T2);
function Te(...e) {
  return E2(nb(e));
}
const A2 = vA,
  bb = E.forwardRef(({ className: e, ...i }, s) =>
    R.jsx(Z0, {
      ref: s,
      className: Te(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e
      ),
      ...i,
    })
  );
bb.displayName = Z0.displayName;
const R2 = ib(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
      variants: {
        variant: {
          default: "border bg-background text-foreground",
          destructive:
            "destructive group border-destructive bg-destructive text-destructive-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    }
  ),
  xb = E.forwardRef(({ className: e, variant: i, ...s }, o) =>
    R.jsx(I0, { ref: o, className: Te(R2({ variant: i }), e), ...s })
  );
xb.displayName = I0.displayName;
const C2 = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx($0, {
    ref: s,
    className: Te(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      e
    ),
    ...i,
  })
);
C2.displayName = $0.displayName;
const Sb = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx(tb, {
    ref: s,
    className: Te(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e
    ),
    "toast-close": "",
    ...i,
    children: R.jsx(zA, { className: "h-4 w-4" }),
  })
);
Sb.displayName = tb.displayName;
const wb = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx(W0, { ref: s, className: Te("text-sm font-semibold", e), ...i })
);
wb.displayName = W0.displayName;
const Tb = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx(J0, { ref: s, className: Te("text-sm opacity-90", e), ...i })
);
Tb.displayName = J0.displayName;
function M2() {
  const { toasts: e } = AE();
  return R.jsxs(A2, {
    children: [
      e.map(function ({ id: i, title: s, description: o, action: u, ...f }) {
        return R.jsxs(
          xb,
          {
            ...f,
            children: [
              R.jsxs("div", {
                className: "grid gap-1",
                children: [
                  s && R.jsx(wb, { children: s }),
                  o && R.jsx(Tb, { children: o }),
                ],
              }),
              u,
              R.jsx(Sb, {}),
            ],
          },
          i
        );
      }),
      R.jsx(bb, {}),
    ],
  });
}
const O2 = ["top", "right", "bottom", "left"],
  gi = Math.min,
  _e = Math.max,
  el = Math.round,
  Uo = Math.floor,
  pn = (e) => ({ x: e, y: e }),
  D2 = { left: "right", right: "left", bottom: "top", top: "bottom" };
function _f(e, i, s) {
  return _e(e, gi(i, s));
}
function zn(e, i) {
  return typeof e == "function" ? e(i) : e;
}
function Ln(e) {
  return e.split("-")[0];
}
function Xa(e) {
  return e.split("-")[1];
}
function vd(e) {
  return e === "x" ? "y" : "x";
}
function bd(e) {
  return e === "y" ? "height" : "width";
}
function mn(e) {
  const i = e[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function xd(e) {
  return vd(mn(e));
}
function N2(e, i, s) {
  s === void 0 && (s = !1);
  const o = Xa(e),
    u = xd(e),
    f = bd(u);
  let d =
    u === "x"
      ? o === (s ? "end" : "start")
        ? "right"
        : "left"
      : o === "start"
      ? "bottom"
      : "top";
  return i.reference[f] > i.floating[f] && (d = nl(d)), [d, nl(d)];
}
function j2(e) {
  const i = nl(e);
  return [Vf(e), i, Vf(i)];
}
function Vf(e) {
  return e.includes("start")
    ? e.replace("start", "end")
    : e.replace("end", "start");
}
const zg = ["left", "right"],
  Lg = ["right", "left"],
  _2 = ["top", "bottom"],
  V2 = ["bottom", "top"];
function z2(e, i, s) {
  switch (e) {
    case "top":
    case "bottom":
      return s ? (i ? Lg : zg) : i ? zg : Lg;
    case "left":
    case "right":
      return i ? _2 : V2;
    default:
      return [];
  }
}
function L2(e, i, s, o) {
  const u = Xa(e);
  let f = z2(Ln(e), s === "start", o);
  return (
    u && ((f = f.map((d) => d + "-" + u)), i && (f = f.concat(f.map(Vf)))), f
  );
}
function nl(e) {
  const i = Ln(e);
  return D2[i] + e.slice(i.length);
}
function P2(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function Eb(e) {
  return typeof e != "number"
    ? P2(e)
    : { top: e, right: e, bottom: e, left: e };
}
function il(e) {
  const { x: i, y: s, width: o, height: u } = e;
  return {
    width: o,
    height: u,
    top: s,
    left: i,
    right: i + o,
    bottom: s + u,
    x: i,
    y: s,
  };
}
function Pg(e, i, s) {
  let { reference: o, floating: u } = e;
  const f = mn(i),
    d = xd(i),
    h = bd(d),
    m = Ln(i),
    p = f === "y",
    y = o.x + o.width / 2 - u.width / 2,
    v = o.y + o.height / 2 - u.height / 2,
    b = o[h] / 2 - u[h] / 2;
  let w;
  switch (m) {
    case "top":
      w = { x: y, y: o.y - u.height };
      break;
    case "bottom":
      w = { x: y, y: o.y + o.height };
      break;
    case "right":
      w = { x: o.x + o.width, y: v };
      break;
    case "left":
      w = { x: o.x - u.width, y: v };
      break;
    default:
      w = { x: o.x, y: o.y };
  }
  switch (Xa(i)) {
    case "start":
      w[d] -= b * (s && p ? -1 : 1);
      break;
    case "end":
      w[d] += b * (s && p ? -1 : 1);
      break;
  }
  return w;
}
async function k2(e, i) {
  var s;
  i === void 0 && (i = {});
  const { x: o, y: u, platform: f, rects: d, elements: h, strategy: m } = e,
    {
      boundary: p = "clippingAncestors",
      rootBoundary: y = "viewport",
      elementContext: v = "floating",
      altBoundary: b = !1,
      padding: w = 0,
    } = zn(i, e),
    T = Eb(w),
    M = h[b ? (v === "floating" ? "reference" : "floating") : v],
    N = il(
      await f.getClippingRect({
        element:
          (s = await (f.isElement == null ? void 0 : f.isElement(M))) == null ||
          s
            ? M
            : M.contextElement ||
              (await (f.getDocumentElement == null
                ? void 0
                : f.getDocumentElement(h.floating))),
        boundary: p,
        rootBoundary: y,
        strategy: m,
      })
    ),
    z =
      v === "floating"
        ? { x: o, y: u, width: d.floating.width, height: d.floating.height }
        : d.reference,
    j = await (f.getOffsetParent == null
      ? void 0
      : f.getOffsetParent(h.floating)),
    B = (await (f.isElement == null ? void 0 : f.isElement(j)))
      ? (await (f.getScale == null ? void 0 : f.getScale(j))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    U = il(
      f.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: h,
            rect: z,
            offsetParent: j,
            strategy: m,
          })
        : z
    );
  return {
    top: (N.top - U.top + T.top) / B.y,
    bottom: (U.bottom - N.bottom + T.bottom) / B.y,
    left: (N.left - U.left + T.left) / B.x,
    right: (U.right - N.right + T.right) / B.x,
  };
}
const U2 = 50,
  B2 = async (e, i, s) => {
    const {
        placement: o = "bottom",
        strategy: u = "absolute",
        middleware: f = [],
        platform: d,
      } = s,
      h = d.detectOverflow ? d : { ...d, detectOverflow: k2 },
      m = await (d.isRTL == null ? void 0 : d.isRTL(i));
    let p = await d.getElementRects({ reference: e, floating: i, strategy: u }),
      { x: y, y: v } = Pg(p, o, m),
      b = o,
      w = 0;
    const T = {};
    for (let C = 0; C < f.length; C++) {
      const M = f[C];
      if (!M) continue;
      const { name: N, fn: z } = M,
        {
          x: j,
          y: B,
          data: U,
          reset: K,
        } = await z({
          x: y,
          y: v,
          initialPlacement: o,
          placement: b,
          strategy: u,
          middlewareData: T,
          rects: p,
          platform: h,
          elements: { reference: e, floating: i },
        });
      (y = j ?? y),
        (v = B ?? v),
        (T[N] = { ...T[N], ...U }),
        K &&
          w < U2 &&
          (w++,
          typeof K == "object" &&
            (K.placement && (b = K.placement),
            K.rects &&
              (p =
                K.rects === !0
                  ? await d.getElementRects({
                      reference: e,
                      floating: i,
                      strategy: u,
                    })
                  : K.rects),
            ({ x: y, y: v } = Pg(p, b, m))),
          (C = -1));
    }
    return { x: y, y: v, placement: b, strategy: u, middlewareData: T };
  },
  H2 = (e) => ({
    name: "arrow",
    options: e,
    async fn(i) {
      const {
          x: s,
          y: o,
          placement: u,
          rects: f,
          platform: d,
          elements: h,
          middlewareData: m,
        } = i,
        { element: p, padding: y = 0 } = zn(e, i) || {};
      if (p == null) return {};
      const v = Eb(y),
        b = { x: s, y: o },
        w = xd(u),
        T = bd(w),
        C = await d.getDimensions(p),
        M = w === "y",
        N = M ? "top" : "left",
        z = M ? "bottom" : "right",
        j = M ? "clientHeight" : "clientWidth",
        B = f.reference[T] + f.reference[w] - b[w] - f.floating[T],
        U = b[w] - f.reference[w],
        K = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(p));
      let Z = K ? K[j] : 0;
      (!Z || !(await (d.isElement == null ? void 0 : d.isElement(K)))) &&
        (Z = h.floating[j] || f.floating[T]);
      const H = B / 2 - U / 2,
        tt = Z / 2 - C[T] / 2 - 1,
        ut = gi(v[N], tt),
        yt = gi(v[z], tt),
        ht = ut,
        wt = Z - C[T] - yt,
        J = Z / 2 - C[T] / 2 + H,
        ct = _f(ht, J, wt),
        _ =
          !m.arrow &&
          Xa(u) != null &&
          J !== ct &&
          f.reference[T] / 2 - (J < ht ? ut : yt) - C[T] / 2 < 0,
        Q = _ ? (J < ht ? J - ht : J - wt) : 0;
      return {
        [w]: b[w] + Q,
        data: {
          [w]: ct,
          centerOffset: J - ct - Q,
          ...(_ && { alignmentOffset: Q }),
        },
        reset: _,
      };
    },
  }),
  q2 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(i) {
          var s, o;
          const {
              placement: u,
              middlewareData: f,
              rects: d,
              initialPlacement: h,
              platform: m,
              elements: p,
            } = i,
            {
              mainAxis: y = !0,
              crossAxis: v = !0,
              fallbackPlacements: b,
              fallbackStrategy: w = "bestFit",
              fallbackAxisSideDirection: T = "none",
              flipAlignment: C = !0,
              ...M
            } = zn(e, i);
          if ((s = f.arrow) != null && s.alignmentOffset) return {};
          const N = Ln(u),
            z = mn(h),
            j = Ln(h) === h,
            B = await (m.isRTL == null ? void 0 : m.isRTL(p.floating)),
            U = b || (j || !C ? [nl(h)] : j2(h)),
            K = T !== "none";
          !b && K && U.push(...L2(h, C, T, B));
          const Z = [h, ...U],
            H = await m.detectOverflow(i, M),
            tt = [];
          let ut = ((o = f.flip) == null ? void 0 : o.overflows) || [];
          if ((y && tt.push(H[N]), v)) {
            const J = N2(u, d, B);
            tt.push(H[J[0]], H[J[1]]);
          }
          if (
            ((ut = [...ut, { placement: u, overflows: tt }]),
            !tt.every((J) => J <= 0))
          ) {
            var yt, ht;
            const J = (((yt = f.flip) == null ? void 0 : yt.index) || 0) + 1,
              ct = Z[J];
            if (
              ct &&
              (!(v === "alignment" ? z !== mn(ct) : !1) ||
                ut.every((F) =>
                  mn(F.placement) === z ? F.overflows[0] > 0 : !0
                ))
            )
              return {
                data: { index: J, overflows: ut },
                reset: { placement: ct },
              };
            let _ =
              (ht = ut
                .filter((Q) => Q.overflows[0] <= 0)
                .sort((Q, F) => Q.overflows[1] - F.overflows[1])[0]) == null
                ? void 0
                : ht.placement;
            if (!_)
              switch (w) {
                case "bestFit": {
                  var wt;
                  const Q =
                    (wt = ut
                      .filter((F) => {
                        if (K) {
                          const $ = mn(F.placement);
                          return $ === z || $ === "y";
                        }
                        return !0;
                      })
                      .map((F) => [
                        F.placement,
                        F.overflows
                          .filter(($) => $ > 0)
                          .reduce(($, S) => $ + S, 0),
                      ])
                      .sort((F, $) => F[1] - $[1])[0]) == null
                      ? void 0
                      : wt[0];
                  Q && (_ = Q);
                  break;
                }
                case "initialPlacement":
                  _ = h;
                  break;
              }
            if (u !== _) return { reset: { placement: _ } };
          }
          return {};
        },
      }
    );
  };
function kg(e, i) {
  return {
    top: e.top - i.height,
    right: e.right - i.width,
    bottom: e.bottom - i.height,
    left: e.left - i.width,
  };
}
function Ug(e) {
  return O2.some((i) => e[i] >= 0);
}
const G2 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "hide",
        options: e,
        async fn(i) {
          const { rects: s, platform: o } = i,
            { strategy: u = "referenceHidden", ...f } = zn(e, i);
          switch (u) {
            case "referenceHidden": {
              const d = await o.detectOverflow(i, {
                  ...f,
                  elementContext: "reference",
                }),
                h = kg(d, s.reference);
              return {
                data: { referenceHiddenOffsets: h, referenceHidden: Ug(h) },
              };
            }
            case "escaped": {
              const d = await o.detectOverflow(i, { ...f, altBoundary: !0 }),
                h = kg(d, s.floating);
              return { data: { escapedOffsets: h, escaped: Ug(h) } };
            }
            default:
              return {};
          }
        },
      }
    );
  },
  Ab = new Set(["left", "top"]);
async function Y2(e, i) {
  const { placement: s, platform: o, elements: u } = e,
    f = await (o.isRTL == null ? void 0 : o.isRTL(u.floating)),
    d = Ln(s),
    h = Xa(s),
    m = mn(s) === "y",
    p = Ab.has(d) ? -1 : 1,
    y = f && m ? -1 : 1,
    v = zn(i, e);
  let {
    mainAxis: b,
    crossAxis: w,
    alignmentAxis: T,
  } = typeof v == "number"
    ? { mainAxis: v, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: v.mainAxis || 0,
        crossAxis: v.crossAxis || 0,
        alignmentAxis: v.alignmentAxis,
      };
  return (
    h && typeof T == "number" && (w = h === "end" ? T * -1 : T),
    m ? { x: w * y, y: b * p } : { x: b * p, y: w * y }
  );
}
const F2 = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(i) {
          var s, o;
          const { x: u, y: f, placement: d, middlewareData: h } = i,
            m = await Y2(i, e);
          return d === ((s = h.offset) == null ? void 0 : s.placement) &&
            (o = h.arrow) != null &&
            o.alignmentOffset
            ? {}
            : { x: u + m.x, y: f + m.y, data: { ...m, placement: d } };
        },
      }
    );
  },
  X2 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(i) {
          const { x: s, y: o, placement: u, platform: f } = i,
            {
              mainAxis: d = !0,
              crossAxis: h = !1,
              limiter: m = {
                fn: (N) => {
                  let { x: z, y: j } = N;
                  return { x: z, y: j };
                },
              },
              ...p
            } = zn(e, i),
            y = { x: s, y: o },
            v = await f.detectOverflow(i, p),
            b = mn(Ln(u)),
            w = vd(b);
          let T = y[w],
            C = y[b];
          if (d) {
            const N = w === "y" ? "top" : "left",
              z = w === "y" ? "bottom" : "right",
              j = T + v[N],
              B = T - v[z];
            T = _f(j, T, B);
          }
          if (h) {
            const N = b === "y" ? "top" : "left",
              z = b === "y" ? "bottom" : "right",
              j = C + v[N],
              B = C - v[z];
            C = _f(j, C, B);
          }
          const M = m.fn({ ...i, [w]: T, [b]: C });
          return {
            ...M,
            data: { x: M.x - s, y: M.y - o, enabled: { [w]: d, [b]: h } },
          };
        },
      }
    );
  },
  K2 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(i) {
          const { x: s, y: o, placement: u, rects: f, middlewareData: d } = i,
            { offset: h = 0, mainAxis: m = !0, crossAxis: p = !0 } = zn(e, i),
            y = { x: s, y: o },
            v = mn(u),
            b = vd(v);
          let w = y[b],
            T = y[v];
          const C = zn(h, i),
            M =
              typeof C == "number"
                ? { mainAxis: C, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...C };
          if (m) {
            const j = b === "y" ? "height" : "width",
              B = f.reference[b] - f.floating[j] + M.mainAxis,
              U = f.reference[b] + f.reference[j] - M.mainAxis;
            w < B ? (w = B) : w > U && (w = U);
          }
          if (p) {
            var N, z;
            const j = b === "y" ? "width" : "height",
              B = Ab.has(Ln(u)),
              U =
                f.reference[v] -
                f.floating[j] +
                ((B && ((N = d.offset) == null ? void 0 : N[v])) || 0) +
                (B ? 0 : M.crossAxis),
              K =
                f.reference[v] +
                f.reference[j] +
                (B ? 0 : ((z = d.offset) == null ? void 0 : z[v]) || 0) -
                (B ? M.crossAxis : 0);
            T < U ? (T = U) : T > K && (T = K);
          }
          return { [b]: w, [v]: T };
        },
      }
    );
  },
  Q2 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(i) {
          var s, o;
          const { placement: u, rects: f, platform: d, elements: h } = i,
            { apply: m = () => {}, ...p } = zn(e, i),
            y = await d.detectOverflow(i, p),
            v = Ln(u),
            b = Xa(u),
            w = mn(u) === "y",
            { width: T, height: C } = f.floating;
          let M, N;
          v === "top" || v === "bottom"
            ? ((M = v),
              (N =
                b ===
                ((await (d.isRTL == null ? void 0 : d.isRTL(h.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((N = v), (M = b === "end" ? "top" : "bottom"));
          const z = C - y.top - y.bottom,
            j = T - y.left - y.right,
            B = gi(C - y[M], z),
            U = gi(T - y[N], j),
            K = !i.middlewareData.shift;
          let Z = B,
            H = U;
          if (
            ((s = i.middlewareData.shift) != null && s.enabled.x && (H = j),
            (o = i.middlewareData.shift) != null && o.enabled.y && (Z = z),
            K && !b)
          ) {
            const ut = _e(y.left, 0),
              yt = _e(y.right, 0),
              ht = _e(y.top, 0),
              wt = _e(y.bottom, 0);
            w
              ? (H =
                  T -
                  2 * (ut !== 0 || yt !== 0 ? ut + yt : _e(y.left, y.right)))
              : (Z =
                  C -
                  2 * (ht !== 0 || wt !== 0 ? ht + wt : _e(y.top, y.bottom)));
          }
          await m({ ...i, availableWidth: H, availableHeight: Z });
          const tt = await d.getDimensions(h.floating);
          return T !== tt.width || C !== tt.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function El() {
  return typeof window < "u";
}
function Ka(e) {
  return Rb(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ve(e) {
  var i;
  return (
    (e == null || (i = e.ownerDocument) == null ? void 0 : i.defaultView) ||
    window
  );
}
function vn(e) {
  var i;
  return (i = (Rb(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : i.documentElement;
}
function Rb(e) {
  return El() ? e instanceof Node || e instanceof Ve(e).Node : !1;
}
function an(e) {
  return El() ? e instanceof Element || e instanceof Ve(e).Element : !1;
}
function kn(e) {
  return El() ? e instanceof HTMLElement || e instanceof Ve(e).HTMLElement : !1;
}
function Bg(e) {
  return !El() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof Ve(e).ShadowRoot;
}
function hr(e) {
  const { overflow: i, overflowX: s, overflowY: o, display: u } = sn(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(i + o + s) &&
    u !== "inline" &&
    u !== "contents"
  );
}
function Z2(e) {
  return /^(table|td|th)$/.test(Ka(e));
}
function Al(e) {
  try {
    if (e.matches(":popover-open")) return !0;
  } catch {}
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const I2 = /transform|translate|scale|rotate|perspective|filter/,
  W2 = /paint|layout|strict|content/,
  Hi = (e) => !!e && e !== "none";
let ef;
function Sd(e) {
  const i = an(e) ? sn(e) : e;
  return (
    Hi(i.transform) ||
    Hi(i.translate) ||
    Hi(i.scale) ||
    Hi(i.rotate) ||
    Hi(i.perspective) ||
    (!wd() && (Hi(i.backdropFilter) || Hi(i.filter))) ||
    I2.test(i.willChange || "") ||
    W2.test(i.contain || "")
  );
}
function J2(e) {
  let i = vi(e);
  for (; kn(i) && !qa(i); ) {
    if (Sd(i)) return i;
    if (Al(i)) return null;
    i = vi(i);
  }
  return null;
}
function wd() {
  return (
    ef == null &&
      (ef =
        typeof CSS < "u" &&
        CSS.supports &&
        CSS.supports("-webkit-backdrop-filter", "none")),
    ef
  );
}
function qa(e) {
  return /^(html|body|#document)$/.test(Ka(e));
}
function sn(e) {
  return Ve(e).getComputedStyle(e);
}
function Rl(e) {
  return an(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function vi(e) {
  if (Ka(e) === "html") return e;
  const i = e.assignedSlot || e.parentNode || (Bg(e) && e.host) || vn(e);
  return Bg(i) ? i.host : i;
}
function Cb(e) {
  const i = vi(e);
  return qa(i)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : kn(i) && hr(i)
    ? i
    : Cb(i);
}
function rr(e, i, s) {
  var o;
  i === void 0 && (i = []), s === void 0 && (s = !0);
  const u = Cb(e),
    f = u === ((o = e.ownerDocument) == null ? void 0 : o.body),
    d = Ve(u);
  if (f) {
    const h = zf(d);
    return i.concat(
      d,
      d.visualViewport || [],
      hr(u) ? u : [],
      h && s ? rr(h) : []
    );
  } else return i.concat(u, rr(u, [], s));
}
function zf(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Mb(e) {
  const i = sn(e);
  let s = parseFloat(i.width) || 0,
    o = parseFloat(i.height) || 0;
  const u = kn(e),
    f = u ? e.offsetWidth : s,
    d = u ? e.offsetHeight : o,
    h = el(s) !== f || el(o) !== d;
  return h && ((s = f), (o = d)), { width: s, height: o, $: h };
}
function Td(e) {
  return an(e) ? e : e.contextElement;
}
function Ba(e) {
  const i = Td(e);
  if (!kn(i)) return pn(1);
  const s = i.getBoundingClientRect(),
    { width: o, height: u, $: f } = Mb(i);
  let d = (f ? el(s.width) : s.width) / o,
    h = (f ? el(s.height) : s.height) / u;
  return (
    (!d || !Number.isFinite(d)) && (d = 1),
    (!h || !Number.isFinite(h)) && (h = 1),
    { x: d, y: h }
  );
}
const $2 = pn(0);
function Ob(e) {
  const i = Ve(e);
  return !wd() || !i.visualViewport
    ? $2
    : { x: i.visualViewport.offsetLeft, y: i.visualViewport.offsetTop };
}
function tR(e, i, s) {
  return i === void 0 && (i = !1), !s || (i && s !== Ve(e)) ? !1 : i;
}
function Ki(e, i, s, o) {
  i === void 0 && (i = !1), s === void 0 && (s = !1);
  const u = e.getBoundingClientRect(),
    f = Td(e);
  let d = pn(1);
  i && (o ? an(o) && (d = Ba(o)) : (d = Ba(e)));
  const h = tR(f, s, o) ? Ob(f) : pn(0);
  let m = (u.left + h.x) / d.x,
    p = (u.top + h.y) / d.y,
    y = u.width / d.x,
    v = u.height / d.y;
  if (f) {
    const b = Ve(f),
      w = o && an(o) ? Ve(o) : o;
    let T = b,
      C = zf(T);
    for (; C && o && w !== T; ) {
      const M = Ba(C),
        N = C.getBoundingClientRect(),
        z = sn(C),
        j = N.left + (C.clientLeft + parseFloat(z.paddingLeft)) * M.x,
        B = N.top + (C.clientTop + parseFloat(z.paddingTop)) * M.y;
      (m *= M.x),
        (p *= M.y),
        (y *= M.x),
        (v *= M.y),
        (m += j),
        (p += B),
        (T = Ve(C)),
        (C = zf(T));
    }
  }
  return il({ width: y, height: v, x: m, y: p });
}
function Cl(e, i) {
  const s = Rl(e).scrollLeft;
  return i ? i.left + s : Ki(vn(e)).left + s;
}
function Db(e, i) {
  const s = e.getBoundingClientRect(),
    o = s.left + i.scrollLeft - Cl(e, s),
    u = s.top + i.scrollTop;
  return { x: o, y: u };
}
function eR(e) {
  let { elements: i, rect: s, offsetParent: o, strategy: u } = e;
  const f = u === "fixed",
    d = vn(o),
    h = i ? Al(i.floating) : !1;
  if (o === d || (h && f)) return s;
  let m = { scrollLeft: 0, scrollTop: 0 },
    p = pn(1);
  const y = pn(0),
    v = kn(o);
  if ((v || (!v && !f)) && ((Ka(o) !== "body" || hr(d)) && (m = Rl(o)), v)) {
    const w = Ki(o);
    (p = Ba(o)), (y.x = w.x + o.clientLeft), (y.y = w.y + o.clientTop);
  }
  const b = d && !v && !f ? Db(d, m) : pn(0);
  return {
    width: s.width * p.x,
    height: s.height * p.y,
    x: s.x * p.x - m.scrollLeft * p.x + y.x + b.x,
    y: s.y * p.y - m.scrollTop * p.y + y.y + b.y,
  };
}
function nR(e) {
  return Array.from(e.getClientRects());
}
function iR(e) {
  const i = vn(e),
    s = Rl(e),
    o = e.ownerDocument.body,
    u = _e(i.scrollWidth, i.clientWidth, o.scrollWidth, o.clientWidth),
    f = _e(i.scrollHeight, i.clientHeight, o.scrollHeight, o.clientHeight);
  let d = -s.scrollLeft + Cl(e);
  const h = -s.scrollTop;
  return (
    sn(o).direction === "rtl" && (d += _e(i.clientWidth, o.clientWidth) - u),
    { width: u, height: f, x: d, y: h }
  );
}
const Hg = 25;
function aR(e, i) {
  const s = Ve(e),
    o = vn(e),
    u = s.visualViewport;
  let f = o.clientWidth,
    d = o.clientHeight,
    h = 0,
    m = 0;
  if (u) {
    (f = u.width), (d = u.height);
    const y = wd();
    (!y || (y && i === "fixed")) && ((h = u.offsetLeft), (m = u.offsetTop));
  }
  const p = Cl(o);
  if (p <= 0) {
    const y = o.ownerDocument,
      v = y.body,
      b = getComputedStyle(v),
      w =
        (y.compatMode === "CSS1Compat" &&
          parseFloat(b.marginLeft) + parseFloat(b.marginRight)) ||
        0,
      T = Math.abs(o.clientWidth - v.clientWidth - w);
    T <= Hg && (f -= T);
  } else p <= Hg && (f += p);
  return { width: f, height: d, x: h, y: m };
}
function sR(e, i) {
  const s = Ki(e, !0, i === "fixed"),
    o = s.top + e.clientTop,
    u = s.left + e.clientLeft,
    f = kn(e) ? Ba(e) : pn(1),
    d = e.clientWidth * f.x,
    h = e.clientHeight * f.y,
    m = u * f.x,
    p = o * f.y;
  return { width: d, height: h, x: m, y: p };
}
function qg(e, i, s) {
  let o;
  if (i === "viewport") o = aR(e, s);
  else if (i === "document") o = iR(vn(e));
  else if (an(i)) o = sR(i, s);
  else {
    const u = Ob(e);
    o = { x: i.x - u.x, y: i.y - u.y, width: i.width, height: i.height };
  }
  return il(o);
}
function Nb(e, i) {
  const s = vi(e);
  return s === i || !an(s) || qa(s)
    ? !1
    : sn(s).position === "fixed" || Nb(s, i);
}
function rR(e, i) {
  const s = i.get(e);
  if (s) return s;
  let o = rr(e, [], !1).filter((h) => an(h) && Ka(h) !== "body"),
    u = null;
  const f = sn(e).position === "fixed";
  let d = f ? vi(e) : e;
  for (; an(d) && !qa(d); ) {
    const h = sn(d),
      m = Sd(d);
    !m && h.position === "fixed" && (u = null),
      (
        f
          ? !m && !u
          : (!m &&
              h.position === "static" &&
              !!u &&
              (u.position === "absolute" || u.position === "fixed")) ||
            (hr(d) && !m && Nb(e, d))
      )
        ? (o = o.filter((y) => y !== d))
        : (u = h),
      (d = vi(d));
  }
  return i.set(e, o), o;
}
function oR(e) {
  let { element: i, boundary: s, rootBoundary: o, strategy: u } = e;
  const d = [
      ...(s === "clippingAncestors"
        ? Al(i)
          ? []
          : rR(i, this._c)
        : [].concat(s)),
      o,
    ],
    h = qg(i, d[0], u);
  let m = h.top,
    p = h.right,
    y = h.bottom,
    v = h.left;
  for (let b = 1; b < d.length; b++) {
    const w = qg(i, d[b], u);
    (m = _e(w.top, m)),
      (p = gi(w.right, p)),
      (y = gi(w.bottom, y)),
      (v = _e(w.left, v));
  }
  return { width: p - v, height: y - m, x: v, y: m };
}
function lR(e) {
  const { width: i, height: s } = Mb(e);
  return { width: i, height: s };
}
function uR(e, i, s) {
  const o = kn(i),
    u = vn(i),
    f = s === "fixed",
    d = Ki(e, !0, f, i);
  let h = { scrollLeft: 0, scrollTop: 0 };
  const m = pn(0);
  function p() {
    m.x = Cl(u);
  }
  if (o || (!o && !f))
    if (((Ka(i) !== "body" || hr(u)) && (h = Rl(i)), o)) {
      const w = Ki(i, !0, f, i);
      (m.x = w.x + i.clientLeft), (m.y = w.y + i.clientTop);
    } else u && p();
  f && !o && u && p();
  const y = u && !o && !f ? Db(u, h) : pn(0),
    v = d.left + h.scrollLeft - m.x - y.x,
    b = d.top + h.scrollTop - m.y - y.y;
  return { x: v, y: b, width: d.width, height: d.height };
}
function nf(e) {
  return sn(e).position === "static";
}
function Gg(e, i) {
  if (!kn(e) || sn(e).position === "fixed") return null;
  if (i) return i(e);
  let s = e.offsetParent;
  return vn(e) === s && (s = s.ownerDocument.body), s;
}
function jb(e, i) {
  const s = Ve(e);
  if (Al(e)) return s;
  if (!kn(e)) {
    let u = vi(e);
    for (; u && !qa(u); ) {
      if (an(u) && !nf(u)) return u;
      u = vi(u);
    }
    return s;
  }
  let o = Gg(e, i);
  for (; o && Z2(o) && nf(o); ) o = Gg(o, i);
  return o && qa(o) && nf(o) && !Sd(o) ? s : o || J2(e) || s;
}
const cR = async function (e) {
  const i = this.getOffsetParent || jb,
    s = this.getDimensions,
    o = await s(e.floating);
  return {
    reference: uR(e.reference, await i(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: o.width, height: o.height },
  };
};
function fR(e) {
  return sn(e).direction === "rtl";
}
const dR = {
  convertOffsetParentRelativeRectToViewportRelativeRect: eR,
  getDocumentElement: vn,
  getClippingRect: oR,
  getOffsetParent: jb,
  getElementRects: cR,
  getClientRects: nR,
  getDimensions: lR,
  getScale: Ba,
  isElement: an,
  isRTL: fR,
};
function _b(e, i) {
  return (
    e.x === i.x && e.y === i.y && e.width === i.width && e.height === i.height
  );
}
function hR(e, i) {
  let s = null,
    o;
  const u = vn(e);
  function f() {
    var h;
    clearTimeout(o), (h = s) == null || h.disconnect(), (s = null);
  }
  function d(h, m) {
    h === void 0 && (h = !1), m === void 0 && (m = 1), f();
    const p = e.getBoundingClientRect(),
      { left: y, top: v, width: b, height: w } = p;
    if ((h || i(), !b || !w)) return;
    const T = Uo(v),
      C = Uo(u.clientWidth - (y + b)),
      M = Uo(u.clientHeight - (v + w)),
      N = Uo(y),
      j = {
        rootMargin: -T + "px " + -C + "px " + -M + "px " + -N + "px",
        threshold: _e(0, gi(1, m)) || 1,
      };
    let B = !0;
    function U(K) {
      const Z = K[0].intersectionRatio;
      if (Z !== m) {
        if (!B) return d();
        Z
          ? d(!1, Z)
          : (o = setTimeout(() => {
              d(!1, 1e-7);
            }, 1e3));
      }
      Z === 1 && !_b(p, e.getBoundingClientRect()) && d(), (B = !1);
    }
    try {
      s = new IntersectionObserver(U, { ...j, root: u.ownerDocument });
    } catch {
      s = new IntersectionObserver(U, j);
    }
    s.observe(e);
  }
  return d(!0), f;
}
function mR(e, i, s, o) {
  o === void 0 && (o = {});
  const {
      ancestorScroll: u = !0,
      ancestorResize: f = !0,
      elementResize: d = typeof ResizeObserver == "function",
      layoutShift: h = typeof IntersectionObserver == "function",
      animationFrame: m = !1,
    } = o,
    p = Td(e),
    y = u || f ? [...(p ? rr(p) : []), ...(i ? rr(i) : [])] : [];
  y.forEach((N) => {
    u && N.addEventListener("scroll", s, { passive: !0 }),
      f && N.addEventListener("resize", s);
  });
  const v = p && h ? hR(p, s) : null;
  let b = -1,
    w = null;
  d &&
    ((w = new ResizeObserver((N) => {
      let [z] = N;
      z &&
        z.target === p &&
        w &&
        i &&
        (w.unobserve(i),
        cancelAnimationFrame(b),
        (b = requestAnimationFrame(() => {
          var j;
          (j = w) == null || j.observe(i);
        }))),
        s();
    })),
    p && !m && w.observe(p),
    i && w.observe(i));
  let T,
    C = m ? Ki(e) : null;
  m && M();
  function M() {
    const N = Ki(e);
    C && !_b(C, N) && s(), (C = N), (T = requestAnimationFrame(M));
  }
  return (
    s(),
    () => {
      var N;
      y.forEach((z) => {
        u && z.removeEventListener("scroll", s),
          f && z.removeEventListener("resize", s);
      }),
        v?.(),
        (N = w) == null || N.disconnect(),
        (w = null),
        m && cancelAnimationFrame(T);
    }
  );
}
const pR = F2,
  yR = X2,
  gR = q2,
  vR = Q2,
  bR = G2,
  Yg = H2,
  xR = K2,
  SR = (e, i, s) => {
    const o = new Map(),
      u = { platform: dR, ...s },
      f = { ...u.platform, _c: o };
    return B2(e, i, { ...u, platform: f });
  };
var wR = typeof document < "u",
  TR = function () {},
  Fo = wR ? E.useLayoutEffect : TR;
function al(e, i) {
  if (e === i) return !0;
  if (typeof e != typeof i) return !1;
  if (typeof e == "function" && e.toString() === i.toString()) return !0;
  let s, o, u;
  if (e && i && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((s = e.length), s !== i.length)) return !1;
      for (o = s; o-- !== 0; ) if (!al(e[o], i[o])) return !1;
      return !0;
    }
    if (((u = Object.keys(e)), (s = u.length), s !== Object.keys(i).length))
      return !1;
    for (o = s; o-- !== 0; ) if (!{}.hasOwnProperty.call(i, u[o])) return !1;
    for (o = s; o-- !== 0; ) {
      const f = u[o];
      if (!(f === "_owner" && e.$$typeof) && !al(e[f], i[f])) return !1;
    }
    return !0;
  }
  return e !== e && i !== i;
}
function Vb(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Fg(e, i) {
  const s = Vb(e);
  return Math.round(i * s) / s;
}
function af(e) {
  const i = E.useRef(e);
  return (
    Fo(() => {
      i.current = e;
    }),
    i
  );
}
function ER(e) {
  e === void 0 && (e = {});
  const {
      placement: i = "bottom",
      strategy: s = "absolute",
      middleware: o = [],
      platform: u,
      elements: { reference: f, floating: d } = {},
      transform: h = !0,
      whileElementsMounted: m,
      open: p,
    } = e,
    [y, v] = E.useState({
      x: 0,
      y: 0,
      strategy: s,
      placement: i,
      middlewareData: {},
      isPositioned: !1,
    }),
    [b, w] = E.useState(o);
  al(b, o) || w(o);
  const [T, C] = E.useState(null),
    [M, N] = E.useState(null),
    z = E.useCallback((F) => {
      F !== K.current && ((K.current = F), C(F));
    }, []),
    j = E.useCallback((F) => {
      F !== Z.current && ((Z.current = F), N(F));
    }, []),
    B = f || T,
    U = d || M,
    K = E.useRef(null),
    Z = E.useRef(null),
    H = E.useRef(y),
    tt = m != null,
    ut = af(m),
    yt = af(u),
    ht = af(p),
    wt = E.useCallback(() => {
      if (!K.current || !Z.current) return;
      const F = { placement: i, strategy: s, middleware: b };
      yt.current && (F.platform = yt.current),
        SR(K.current, Z.current, F).then(($) => {
          const S = { ...$, isPositioned: ht.current !== !1 };
          J.current &&
            !al(H.current, S) &&
            ((H.current = S),
            bl.flushSync(() => {
              v(S);
            }));
        });
    }, [b, i, s, yt, ht]);
  Fo(() => {
    p === !1 &&
      H.current.isPositioned &&
      ((H.current.isPositioned = !1), v((F) => ({ ...F, isPositioned: !1 })));
  }, [p]);
  const J = E.useRef(!1);
  Fo(
    () => (
      (J.current = !0),
      () => {
        J.current = !1;
      }
    ),
    []
  ),
    Fo(() => {
      if ((B && (K.current = B), U && (Z.current = U), B && U)) {
        if (ut.current) return ut.current(B, U, wt);
        wt();
      }
    }, [B, U, wt, ut, tt]);
  const ct = E.useMemo(
      () => ({ reference: K, floating: Z, setReference: z, setFloating: j }),
      [z, j]
    ),
    _ = E.useMemo(() => ({ reference: B, floating: U }), [B, U]),
    Q = E.useMemo(() => {
      const F = { position: s, left: 0, top: 0 };
      if (!_.floating) return F;
      const $ = Fg(_.floating, y.x),
        S = Fg(_.floating, y.y);
      return h
        ? {
            ...F,
            transform: "translate(" + $ + "px, " + S + "px)",
            ...(Vb(_.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: s, left: $, top: S };
    }, [s, h, _.floating, y.x, y.y]);
  return E.useMemo(
    () => ({ ...y, update: wt, refs: ct, elements: _, floatingStyles: Q }),
    [y, wt, ct, _, Q]
  );
}
const AR = (e) => {
    function i(s) {
      return {}.hasOwnProperty.call(s, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(s) {
        const { element: o, padding: u } = typeof e == "function" ? e(s) : e;
        return o && i(o)
          ? o.current != null
            ? Yg({ element: o.current, padding: u }).fn(s)
            : {}
          : o
          ? Yg({ element: o, padding: u }).fn(s)
          : {};
      },
    };
  },
  RR = (e, i) => {
    const s = pR(e);
    return { name: s.name, fn: s.fn, options: [e, i] };
  },
  CR = (e, i) => {
    const s = yR(e);
    return { name: s.name, fn: s.fn, options: [e, i] };
  },
  MR = (e, i) => ({ fn: xR(e).fn, options: [e, i] }),
  OR = (e, i) => {
    const s = gR(e);
    return { name: s.name, fn: s.fn, options: [e, i] };
  },
  DR = (e, i) => {
    const s = vR(e);
    return { name: s.name, fn: s.fn, options: [e, i] };
  },
  NR = (e, i) => {
    const s = bR(e);
    return { name: s.name, fn: s.fn, options: [e, i] };
  },
  jR = (e, i) => {
    const s = AR(e);
    return { name: s.name, fn: s.fn, options: [e, i] };
  };
var _R = "Arrow",
  zb = E.forwardRef((e, i) => {
    const { children: s, width: o = 10, height: u = 5, ...f } = e;
    return R.jsx(we.svg, {
      ...f,
      ref: i,
      width: o,
      height: u,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? s : R.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
zb.displayName = _R;
var VR = zb;
function zR(e) {
  const [i, s] = E.useState(void 0);
  return (
    yi(() => {
      if (e) {
        s({ width: e.offsetWidth, height: e.offsetHeight });
        const o = new ResizeObserver((u) => {
          if (!Array.isArray(u) || !u.length) return;
          const f = u[0];
          let d, h;
          if ("borderBoxSize" in f) {
            const m = f.borderBoxSize,
              p = Array.isArray(m) ? m[0] : m;
            (d = p.inlineSize), (h = p.blockSize);
          } else (d = e.offsetWidth), (h = e.offsetHeight);
          s({ width: d, height: h });
        });
        return o.observe(e, { box: "border-box" }), () => o.unobserve(e);
      } else s(void 0);
    }, [e]),
    i
  );
}
var Lb = "Popper",
  [Pb, kb] = xl(Lb),
  [N3, Ub] = Pb(Lb),
  Bb = "PopperAnchor",
  Hb = E.forwardRef((e, i) => {
    const { __scopePopper: s, virtualRef: o, ...u } = e,
      f = Ub(Bb, s),
      d = E.useRef(null),
      h = nn(i, d),
      m = E.useRef(null);
    return (
      E.useEffect(() => {
        const p = m.current;
        (m.current = o?.current || d.current),
          p !== m.current && f.onAnchorChange(m.current);
      }),
      o ? null : R.jsx(we.div, { ...u, ref: h })
    );
  });
Hb.displayName = Bb;
var Ed = "PopperContent",
  [LR, PR] = Pb(Ed),
  qb = E.forwardRef((e, i) => {
    const {
        __scopePopper: s,
        side: o = "bottom",
        sideOffset: u = 0,
        align: f = "center",
        alignOffset: d = 0,
        arrowPadding: h = 0,
        avoidCollisions: m = !0,
        collisionBoundary: p = [],
        collisionPadding: y = 0,
        sticky: v = "partial",
        hideWhenDetached: b = !1,
        updatePositionStrategy: w = "optimized",
        onPlaced: T,
        ...C
      } = e,
      M = Ub(Ed, s),
      [N, z] = E.useState(null),
      j = nn(i, (Lt) => z(Lt)),
      [B, U] = E.useState(null),
      K = zR(B),
      Z = K?.width ?? 0,
      H = K?.height ?? 0,
      tt = o + (f !== "center" ? "-" + f : ""),
      ut =
        typeof y == "number"
          ? y
          : { top: 0, right: 0, bottom: 0, left: 0, ...y },
      yt = Array.isArray(p) ? p : [p],
      ht = yt.length > 0,
      wt = { padding: ut, boundary: yt.filter(UR), altBoundary: ht },
      {
        refs: J,
        floatingStyles: ct,
        placement: _,
        isPositioned: Q,
        middlewareData: F,
      } = ER({
        strategy: "fixed",
        placement: tt,
        whileElementsMounted: (...Lt) =>
          mR(...Lt, { animationFrame: w === "always" }),
        elements: { reference: M.anchor },
        middleware: [
          RR({ mainAxis: u + H, alignmentAxis: d }),
          m &&
            CR({
              mainAxis: !0,
              crossAxis: !1,
              limiter: v === "partial" ? MR() : void 0,
              ...wt,
            }),
          m && OR({ ...wt }),
          DR({
            ...wt,
            apply: ({
              elements: Lt,
              rects: Rt,
              availableWidth: Ct,
              availableHeight: Un,
            }) => {
              const { width: Ke, height: rn } = Rt.reference,
                ze = Lt.floating.style;
              ze.setProperty("--radix-popper-available-width", `${Ct}px`),
                ze.setProperty("--radix-popper-available-height", `${Un}px`),
                ze.setProperty("--radix-popper-anchor-width", `${Ke}px`),
                ze.setProperty("--radix-popper-anchor-height", `${rn}px`);
            },
          }),
          B && jR({ element: B, padding: h }),
          BR({ arrowWidth: Z, arrowHeight: H }),
          b && NR({ strategy: "referenceHidden", ...wt }),
        ],
      }),
      [$, S] = Fb(_),
      G = pi(T);
    yi(() => {
      Q && G?.();
    }, [Q, G]);
    const W = F.arrow?.x,
      I = F.arrow?.y,
      rt = F.arrow?.centerOffset !== 0,
      [ft, st] = E.useState();
    return (
      yi(() => {
        N && st(window.getComputedStyle(N).zIndex);
      }, [N]),
      R.jsx("div", {
        ref: J.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...ct,
          transform: Q ? ct.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: ft,
          "--radix-popper-transform-origin": [
            F.transformOrigin?.x,
            F.transformOrigin?.y,
          ].join(" "),
          ...(F.hide?.referenceHidden && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: R.jsx(LR, {
          scope: s,
          placedSide: $,
          onArrowChange: U,
          arrowX: W,
          arrowY: I,
          shouldHideArrow: rt,
          children: R.jsx(we.div, {
            "data-side": $,
            "data-align": S,
            ...C,
            ref: j,
            style: { ...C.style, animation: Q ? void 0 : "none" },
          }),
        }),
      })
    );
  });
qb.displayName = Ed;
var Gb = "PopperArrow",
  kR = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Yb = E.forwardRef(function (i, s) {
    const { __scopePopper: o, ...u } = i,
      f = PR(Gb, o),
      d = kR[f.placedSide];
    return R.jsx("span", {
      ref: f.onArrowChange,
      style: {
        position: "absolute",
        left: f.arrowX,
        top: f.arrowY,
        [d]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[f.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[f.placedSide],
        visibility: f.shouldHideArrow ? "hidden" : void 0,
      },
      children: R.jsx(VR, {
        ...u,
        ref: s,
        style: { ...u.style, display: "block" },
      }),
    });
  });
Yb.displayName = Gb;
function UR(e) {
  return e !== null;
}
var BR = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(i) {
    const { placement: s, rects: o, middlewareData: u } = i,
      d = u.arrow?.centerOffset !== 0,
      h = d ? 0 : e.arrowWidth,
      m = d ? 0 : e.arrowHeight,
      [p, y] = Fb(s),
      v = { start: "0%", center: "50%", end: "100%" }[y],
      b = (u.arrow?.x ?? 0) + h / 2,
      w = (u.arrow?.y ?? 0) + m / 2;
    let T = "",
      C = "";
    return (
      p === "bottom"
        ? ((T = d ? v : `${b}px`), (C = `${-m}px`))
        : p === "top"
        ? ((T = d ? v : `${b}px`), (C = `${o.floating.height + m}px`))
        : p === "right"
        ? ((T = `${-m}px`), (C = d ? v : `${w}px`))
        : p === "left" &&
          ((T = `${o.floating.width + m}px`), (C = d ? v : `${w}px`)),
      { data: { x: T, y: C } }
    );
  },
});
function Fb(e) {
  const [i, s = "center"] = e.split("-");
  return [i, s];
}
var HR = Hb,
  qR = qb,
  GR = Yb,
  [Ml] = xl("Tooltip", [kb]),
  Ad = kb(),
  Xb = "TooltipProvider",
  YR = 700,
  Xg = "tooltip.open",
  [FR, Kb] = Ml(Xb),
  Qb = (e) => {
    const {
        __scopeTooltip: i,
        delayDuration: s = YR,
        skipDelayDuration: o = 300,
        disableHoverableContent: u = !1,
        children: f,
      } = e,
      d = E.useRef(!0),
      h = E.useRef(!1),
      m = E.useRef(0);
    return (
      E.useEffect(() => {
        const p = m.current;
        return () => window.clearTimeout(p);
      }, []),
      R.jsx(FR, {
        scope: i,
        isOpenDelayedRef: d,
        delayDuration: s,
        onOpen: E.useCallback(() => {
          window.clearTimeout(m.current), (d.current = !1);
        }, []),
        onClose: E.useCallback(() => {
          window.clearTimeout(m.current),
            (m.current = window.setTimeout(() => (d.current = !0), o));
        }, [o]),
        isPointerInTransitRef: h,
        onPointerInTransitChange: E.useCallback((p) => {
          h.current = p;
        }, []),
        disableHoverableContent: u,
        children: f,
      })
    );
  };
Qb.displayName = Xb;
var Zb = "Tooltip",
  [j3, mr] = Ml(Zb),
  Lf = "TooltipTrigger",
  XR = E.forwardRef((e, i) => {
    const { __scopeTooltip: s, ...o } = e,
      u = mr(Lf, s),
      f = Kb(Lf, s),
      d = Ad(s),
      h = E.useRef(null),
      m = nn(i, h, u.onTriggerChange),
      p = E.useRef(!1),
      y = E.useRef(!1),
      v = E.useCallback(() => (p.current = !1), []);
    return (
      E.useEffect(
        () => () => document.removeEventListener("pointerup", v),
        [v]
      ),
      R.jsx(HR, {
        asChild: !0,
        ...d,
        children: R.jsx(we.button, {
          "aria-describedby": u.open ? u.contentId : void 0,
          "data-state": u.stateAttribute,
          ...o,
          ref: m,
          onPointerMove: Jt(e.onPointerMove, (b) => {
            b.pointerType !== "touch" &&
              !y.current &&
              !f.isPointerInTransitRef.current &&
              (u.onTriggerEnter(), (y.current = !0));
          }),
          onPointerLeave: Jt(e.onPointerLeave, () => {
            u.onTriggerLeave(), (y.current = !1);
          }),
          onPointerDown: Jt(e.onPointerDown, () => {
            u.open && u.onClose(),
              (p.current = !0),
              document.addEventListener("pointerup", v, { once: !0 });
          }),
          onFocus: Jt(e.onFocus, () => {
            p.current || u.onOpen();
          }),
          onBlur: Jt(e.onBlur, u.onClose),
          onClick: Jt(e.onClick, u.onClose),
        }),
      })
    );
  });
XR.displayName = Lf;
var Rd = "TooltipPortal",
  [KR, QR] = Ml(Rd, { forceMount: void 0 }),
  Ib = (e) => {
    const { __scopeTooltip: i, forceMount: s, children: o, container: u } = e,
      f = mr(Rd, i);
    return R.jsx(KR, {
      scope: i,
      forceMount: s,
      children: R.jsx(Sl, {
        present: s || f.open,
        children: R.jsx(dd, { asChild: !0, container: u, children: o }),
      }),
    });
  };
Ib.displayName = Rd;
var Ga = "TooltipContent",
  Wb = E.forwardRef((e, i) => {
    const s = QR(Ga, e.__scopeTooltip),
      { forceMount: o = s.forceMount, side: u = "top", ...f } = e,
      d = mr(Ga, e.__scopeTooltip);
    return R.jsx(Sl, {
      present: o || d.open,
      children: d.disableHoverableContent
        ? R.jsx(Jb, { side: u, ...f, ref: i })
        : R.jsx(ZR, { side: u, ...f, ref: i }),
    });
  }),
  ZR = E.forwardRef((e, i) => {
    const s = mr(Ga, e.__scopeTooltip),
      o = Kb(Ga, e.__scopeTooltip),
      u = E.useRef(null),
      f = nn(i, u),
      [d, h] = E.useState(null),
      { trigger: m, onClose: p } = s,
      y = u.current,
      { onPointerInTransitChange: v } = o,
      b = E.useCallback(() => {
        h(null), v(!1);
      }, [v]),
      w = E.useCallback(
        (T, C) => {
          const M = T.currentTarget,
            N = { x: T.clientX, y: T.clientY },
            z = tC(N, M.getBoundingClientRect()),
            j = eC(N, z),
            B = nC(C.getBoundingClientRect()),
            U = aC([...j, ...B]);
          h(U), v(!0);
        },
        [v]
      );
    return (
      E.useEffect(() => () => b(), [b]),
      E.useEffect(() => {
        if (m && y) {
          const T = (M) => w(M, y),
            C = (M) => w(M, m);
          return (
            m.addEventListener("pointerleave", T),
            y.addEventListener("pointerleave", C),
            () => {
              m.removeEventListener("pointerleave", T),
                y.removeEventListener("pointerleave", C);
            }
          );
        }
      }, [m, y, w, b]),
      E.useEffect(() => {
        if (d) {
          const T = (C) => {
            const M = C.target,
              N = { x: C.clientX, y: C.clientY },
              z = m?.contains(M) || y?.contains(M),
              j = !iC(N, d);
            z ? b() : j && (b(), p());
          };
          return (
            document.addEventListener("pointermove", T),
            () => document.removeEventListener("pointermove", T)
          );
        }
      }, [m, y, d, p, b]),
      R.jsx(Jb, { ...e, ref: f })
    );
  }),
  [IR, WR] = Ml(Zb, { isInside: !1 }),
  JR = OE("TooltipContent"),
  Jb = E.forwardRef((e, i) => {
    const {
        __scopeTooltip: s,
        children: o,
        "aria-label": u,
        onEscapeKeyDown: f,
        onPointerDownOutside: d,
        ...h
      } = e,
      m = mr(Ga, s),
      p = Ad(s),
      { onClose: y } = m;
    return (
      E.useEffect(
        () => (
          document.addEventListener(Xg, y),
          () => document.removeEventListener(Xg, y)
        ),
        [y]
      ),
      E.useEffect(() => {
        if (m.trigger) {
          const v = (b) => {
            b.target?.contains(m.trigger) && y();
          };
          return (
            window.addEventListener("scroll", v, { capture: !0 }),
            () => window.removeEventListener("scroll", v, { capture: !0 })
          );
        }
      }, [m.trigger, y]),
      R.jsx(fd, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: f,
        onPointerDownOutside: d,
        onFocusOutside: (v) => v.preventDefault(),
        onDismiss: y,
        children: R.jsxs(qR, {
          "data-state": m.stateAttribute,
          ...p,
          ...h,
          ref: i,
          style: {
            ...h.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            R.jsx(JR, { children: o }),
            R.jsx(IR, {
              scope: s,
              isInside: !0,
              children: R.jsx(tA, {
                id: m.contentId,
                role: "tooltip",
                children: u || o,
              }),
            }),
          ],
        }),
      })
    );
  });
Wb.displayName = Ga;
var $b = "TooltipArrow",
  $R = E.forwardRef((e, i) => {
    const { __scopeTooltip: s, ...o } = e,
      u = Ad(s);
    return WR($b, s).isInside ? null : R.jsx(GR, { ...u, ...o, ref: i });
  });
$R.displayName = $b;
function tC(e, i) {
  const s = Math.abs(i.top - e.y),
    o = Math.abs(i.bottom - e.y),
    u = Math.abs(i.right - e.x),
    f = Math.abs(i.left - e.x);
  switch (Math.min(s, o, u, f)) {
    case f:
      return "left";
    case u:
      return "right";
    case s:
      return "top";
    case o:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function eC(e, i, s = 5) {
  const o = [];
  switch (i) {
    case "top":
      o.push({ x: e.x - s, y: e.y + s }, { x: e.x + s, y: e.y + s });
      break;
    case "bottom":
      o.push({ x: e.x - s, y: e.y - s }, { x: e.x + s, y: e.y - s });
      break;
    case "left":
      o.push({ x: e.x + s, y: e.y - s }, { x: e.x + s, y: e.y + s });
      break;
    case "right":
      o.push({ x: e.x - s, y: e.y - s }, { x: e.x - s, y: e.y + s });
      break;
  }
  return o;
}
function nC(e) {
  const { top: i, right: s, bottom: o, left: u } = e;
  return [
    { x: u, y: i },
    { x: s, y: i },
    { x: s, y: o },
    { x: u, y: o },
  ];
}
function iC(e, i) {
  const { x: s, y: o } = e;
  let u = !1;
  for (let f = 0, d = i.length - 1; f < i.length; d = f++) {
    const h = i[f],
      m = i[d],
      p = h.x,
      y = h.y,
      v = m.x,
      b = m.y;
    y > o != b > o && s < ((v - p) * (o - y)) / (b - y) + p && (u = !u);
  }
  return u;
}
function aC(e) {
  const i = e.slice();
  return (
    i.sort((s, o) =>
      s.x < o.x ? -1 : s.x > o.x ? 1 : s.y < o.y ? -1 : s.y > o.y ? 1 : 0
    ),
    sC(i)
  );
}
function sC(e) {
  if (e.length <= 1) return e.slice();
  const i = [];
  for (let o = 0; o < e.length; o++) {
    const u = e[o];
    for (; i.length >= 2; ) {
      const f = i[i.length - 1],
        d = i[i.length - 2];
      if ((f.x - d.x) * (u.y - d.y) >= (f.y - d.y) * (u.x - d.x)) i.pop();
      else break;
    }
    i.push(u);
  }
  i.pop();
  const s = [];
  for (let o = e.length - 1; o >= 0; o--) {
    const u = e[o];
    for (; s.length >= 2; ) {
      const f = s[s.length - 1],
        d = s[s.length - 2];
      if ((f.x - d.x) * (u.y - d.y) >= (f.y - d.y) * (u.x - d.x)) s.pop();
      else break;
    }
    s.push(u);
  }
  return (
    s.pop(),
    i.length === 1 && s.length === 1 && i[0].x === s[0].x && i[0].y === s[0].y
      ? i
      : i.concat(s)
  );
}
var rC = Qb,
  oC = Ib,
  tx = Wb;
const lC = rC,
  uC = E.forwardRef(({ className: e, sideOffset: i = 4, ...s }, o) =>
    R.jsx(oC, {
      children: R.jsx(tx, {
        ref: o,
        sideOffset: i,
        className: Te(
          "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-tooltip-content-transform-origin]",
          e
        ),
        ...s,
      }),
    })
  );
uC.displayName = tx.displayName;
const ex = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx("div", {
    ref: s,
    className: Te("rounded-xl border bg-card text-card-foreground shadow", e),
    ...i,
  })
);
ex.displayName = "Card";
const cC = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx("div", {
    ref: s,
    className: Te("flex flex-col space-y-1.5 p-6", e),
    ...i,
  })
);
cC.displayName = "CardHeader";
const fC = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx("div", {
    ref: s,
    className: Te("font-semibold leading-none tracking-tight", e),
    ...i,
  })
);
fC.displayName = "CardTitle";
const dC = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx("div", {
    ref: s,
    className: Te("text-sm text-muted-foreground", e),
    ...i,
  })
);
dC.displayName = "CardDescription";
const nx = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx("div", { ref: s, className: Te("p-6 pt-0", e), ...i })
);
nx.displayName = "CardContent";
const hC = E.forwardRef(({ className: e, ...i }, s) =>
  R.jsx("div", { ref: s, className: Te("flex items-center p-6 pt-0", e), ...i })
);
hC.displayName = "CardFooter";
function mC() {
  return R.jsx("div", {
    className:
      "min-h-screen w-full flex items-center justify-center bg-gray-50",
    children: R.jsx(ex, {
      className: "w-full max-w-md mx-4",
      children: R.jsxs(nx, {
        className: "pt-6",
        children: [
          R.jsxs("div", {
            className: "flex mb-4 gap-2",
            children: [
              R.jsx(OA, { className: "h-8 w-8 text-red-500" }),
              R.jsx("h1", {
                className: "text-2xl font-bold text-gray-900",
                children: "404 Page Not Found",
              }),
            ],
          }),
          R.jsx("p", {
            className: "mt-4 text-sm text-gray-600",
            children: "Did you forget to add the page to the router?",
          }),
        ],
      }),
    }),
  });
}
function pC() {
  const e = E.useRef(null);
  return (
    E.useEffect(() => {
      const i = e.current;
      if (!i) return;
      const s = i.getContext("2d");
      if (!s) return;
      let o,
        u = [];
      const f = () => {
          (i.width = window.innerWidth), (i.height = window.innerHeight);
        },
        d = () => {
          u = [];
          const m = Math.floor((window.innerWidth * window.innerHeight) / 3e3);
          for (let p = 0; p < m; p++)
            u.push({
              x: Math.random() * i.width,
              y: Math.random() * i.height,
              size: Math.random() * 2 + 0.5,
              speedX: (Math.random() - 0.5) * 0.3,
              speedY: (Math.random() - 0.5) * 0.3,
              opacity: Math.random(),
              opacitySpeed: (Math.random() - 0.5) * 0.02,
            });
        },
        h = () => {
          s.clearRect(0, 0, i.width, i.height),
            u.forEach((m) => {
              (m.x += m.speedX),
                (m.y += m.speedY),
                m.x < 0 && (m.x = i.width),
                m.x > i.width && (m.x = 0),
                m.y < 0 && (m.y = i.height),
                m.y > i.height && (m.y = 0),
                (m.opacity += m.opacitySpeed),
                (m.opacity <= 0.1 || m.opacity >= 1) && (m.opacitySpeed *= -1),
                s.beginPath(),
                s.arc(m.x, m.y, m.size, 0, Math.PI * 2),
                (s.fillStyle = `rgba(255, 255, 255, ${m.opacity})`),
                s.fill();
            }),
            (o = requestAnimationFrame(h));
        };
      return (
        window.addEventListener("resize", () => {
          f(), d();
        }),
        f(),
        d(),
        h(),
        () => {
          window.removeEventListener("resize", f), cancelAnimationFrame(o);
        }
      );
    }, []),
    R.jsx("canvas", {
      ref: e,
      className: "fixed inset-0 w-full h-full pointer-events-none z-0",
      style: { background: "linear-gradient(to bottom, #03010A, #0A051A)" },
    })
  );
}
const ix = E.createContext({});
function yC(e) {
  const i = E.useRef(null);
  return i.current === null && (i.current = e()), i.current;
}
const gC = typeof window < "u",
  vC = gC ? E.useLayoutEffect : E.useEffect,
  Cd = E.createContext(null);
function Md(e, i) {
  e.indexOf(i) === -1 && e.push(i);
}
function sl(e, i) {
  const s = e.indexOf(i);
  s > -1 && e.splice(s, 1);
}
const gn = (e, i, s) => (s > i ? i : s < e ? e : s);
let Od = () => {};
const Pn = {},
  ax = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function sx(e) {
  return typeof e == "object" && e !== null;
}
const rx = (e) => /^0[^.\s]+$/u.test(e);
function ox(e) {
  let i;
  return () => (i === void 0 && (i = e()), i);
}
const Xe = (e) => e,
  bC = (e, i) => (s) => i(e(s)),
  pr = (...e) => e.reduce(bC),
  or = (e, i, s) => {
    const o = i - e;
    return o === 0 ? 1 : (s - e) / o;
  };
class Dd {
  constructor() {
    this.subscriptions = [];
  }
  add(i) {
    return Md(this.subscriptions, i), () => sl(this.subscriptions, i);
  }
  notify(i, s, o) {
    const u = this.subscriptions.length;
    if (u)
      if (u === 1) this.subscriptions[0](i, s, o);
      else
        for (let f = 0; f < u; f++) {
          const d = this.subscriptions[f];
          d && d(i, s, o);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const tn = (e) => e * 1e3,
  Fe = (e) => e / 1e3;
function lx(e, i) {
  return i ? e * (1e3 / i) : 0;
}
const ux = (e, i, s) =>
    (((1 - 3 * s + 3 * i) * e + (3 * s - 6 * i)) * e + 3 * i) * e,
  xC = 1e-7,
  SC = 12;
function wC(e, i, s, o, u) {
  let f,
    d,
    h = 0;
  do (d = i + (s - i) / 2), (f = ux(d, o, u) - e), f > 0 ? (s = d) : (i = d);
  while (Math.abs(f) > xC && ++h < SC);
  return d;
}
function yr(e, i, s, o) {
  if (e === i && s === o) return Xe;
  const u = (f) => wC(f, 0, 1, e, s);
  return (f) => (f === 0 || f === 1 ? f : ux(u(f), i, o));
}
const cx = (e) => (i) => i <= 0.5 ? e(2 * i) / 2 : (2 - e(2 * (1 - i))) / 2,
  fx = (e) => (i) => 1 - e(1 - i),
  dx = yr(0.33, 1.53, 0.69, 0.99),
  Nd = fx(dx),
  hx = cx(Nd),
  mx = (e) =>
    (e *= 2) < 1 ? 0.5 * Nd(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
  jd = (e) => 1 - Math.sin(Math.acos(e)),
  px = fx(jd),
  yx = cx(jd),
  TC = yr(0.42, 0, 1, 1),
  EC = yr(0, 0, 0.58, 1),
  gx = yr(0.42, 0, 0.58, 1),
  AC = (e) => Array.isArray(e) && typeof e[0] != "number",
  vx = (e) => Array.isArray(e) && typeof e[0] == "number",
  RC = {
    linear: Xe,
    easeIn: TC,
    easeInOut: gx,
    easeOut: EC,
    circIn: jd,
    circInOut: yx,
    circOut: px,
    backIn: Nd,
    backInOut: hx,
    backOut: dx,
    anticipate: mx,
  },
  CC = (e) => typeof e == "string",
  Kg = (e) => {
    if (vx(e)) {
      Od(e.length === 4);
      const [i, s, o, u] = e;
      return yr(i, s, o, u);
    } else if (CC(e)) return RC[e];
    return e;
  },
  Bo = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function MC(e, i) {
  let s = new Set(),
    o = new Set(),
    u = !1,
    f = !1;
  const d = new WeakSet();
  let h = { delta: 0, timestamp: 0, isProcessing: !1 };
  function m(y) {
    d.has(y) && (p.schedule(y), e()), y(h);
  }
  const p = {
    schedule: (y, v = !1, b = !1) => {
      const T = b && u ? s : o;
      return v && d.add(y), T.has(y) || T.add(y), y;
    },
    cancel: (y) => {
      o.delete(y), d.delete(y);
    },
    process: (y) => {
      if (((h = y), u)) {
        f = !0;
        return;
      }
      (u = !0),
        ([s, o] = [o, s]),
        s.forEach(m),
        s.clear(),
        (u = !1),
        f && ((f = !1), p.process(y));
    },
  };
  return p;
}
const OC = 40;
function bx(e, i) {
  let s = !1,
    o = !0;
  const u = { delta: 0, timestamp: 0, isProcessing: !1 },
    f = () => (s = !0),
    d = Bo.reduce((j, B) => ((j[B] = MC(f)), j), {}),
    {
      setup: h,
      read: m,
      resolveKeyframes: p,
      preUpdate: y,
      update: v,
      preRender: b,
      render: w,
      postRender: T,
    } = d,
    C = () => {
      const j = Pn.useManualTiming ? u.timestamp : performance.now();
      (s = !1),
        Pn.useManualTiming ||
          (u.delta = o ? 1e3 / 60 : Math.max(Math.min(j - u.timestamp, OC), 1)),
        (u.timestamp = j),
        (u.isProcessing = !0),
        h.process(u),
        m.process(u),
        p.process(u),
        y.process(u),
        v.process(u),
        b.process(u),
        w.process(u),
        T.process(u),
        (u.isProcessing = !1),
        s && i && ((o = !1), e(C));
    },
    M = () => {
      (s = !0), (o = !0), u.isProcessing || e(C);
    };
  return {
    schedule: Bo.reduce((j, B) => {
      const U = d[B];
      return (j[B] = (K, Z = !1, H = !1) => (s || M(), U.schedule(K, Z, H))), j;
    }, {}),
    cancel: (j) => {
      for (let B = 0; B < Bo.length; B++) d[Bo[B]].cancel(j);
    },
    state: u,
    steps: d,
  };
}
const {
  schedule: zt,
  cancel: bi,
  state: re,
  steps: sf,
} = bx(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Xe, !0);
let Xo;
function DC() {
  Xo = void 0;
}
const me = {
    now: () => (
      Xo === void 0 &&
        me.set(
          re.isProcessing || Pn.useManualTiming
            ? re.timestamp
            : performance.now()
        ),
      Xo
    ),
    set: (e) => {
      (Xo = e), queueMicrotask(DC);
    },
  },
  xx = (e) => (i) => typeof i == "string" && i.startsWith(e),
  Sx = xx("--"),
  NC = xx("var(--"),
  _d = (e) => (NC(e) ? jC.test(e.split("/*")[0].trim()) : !1),
  jC =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Qg(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const Qa = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: (e) => e,
  },
  lr = { ...Qa, transform: (e) => gn(0, 1, e) },
  Ho = { ...Qa, default: 1 },
  tr = (e) => Math.round(e * 1e5) / 1e5,
  Vd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function _C(e) {
  return e == null;
}
const VC =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  zd = (e, i) => (s) =>
    !!(
      (typeof s == "string" && VC.test(s) && s.startsWith(e)) ||
      (i && !_C(s) && Object.prototype.hasOwnProperty.call(s, i))
    ),
  wx = (e, i, s) => (o) => {
    if (typeof o != "string") return o;
    const [u, f, d, h] = o.match(Vd);
    return {
      [e]: parseFloat(u),
      [i]: parseFloat(f),
      [s]: parseFloat(d),
      alpha: h !== void 0 ? parseFloat(h) : 1,
    };
  },
  zC = (e) => gn(0, 255, e),
  rf = { ...Qa, transform: (e) => Math.round(zC(e)) },
  Yi = {
    test: zd("rgb", "red"),
    parse: wx("red", "green", "blue"),
    transform: ({ red: e, green: i, blue: s, alpha: o = 1 }) =>
      "rgba(" +
      rf.transform(e) +
      ", " +
      rf.transform(i) +
      ", " +
      rf.transform(s) +
      ", " +
      tr(lr.transform(o)) +
      ")",
  };
function LC(e) {
  let i = "",
    s = "",
    o = "",
    u = "";
  return (
    e.length > 5
      ? ((i = e.substring(1, 3)),
        (s = e.substring(3, 5)),
        (o = e.substring(5, 7)),
        (u = e.substring(7, 9)))
      : ((i = e.substring(1, 2)),
        (s = e.substring(2, 3)),
        (o = e.substring(3, 4)),
        (u = e.substring(4, 5)),
        (i += i),
        (s += s),
        (o += o),
        (u += u)),
    {
      red: parseInt(i, 16),
      green: parseInt(s, 16),
      blue: parseInt(o, 16),
      alpha: u ? parseInt(u, 16) / 255 : 1,
    }
  );
}
const Pf = { test: zd("#"), parse: LC, transform: Yi.transform },
  gr = (e) => ({
    test: (i) =>
      typeof i == "string" && i.endsWith(e) && i.split(" ").length === 1,
    parse: parseFloat,
    transform: (i) => `${i}${e}`,
  }),
  hi = gr("deg"),
  yn = gr("%"),
  it = gr("px"),
  PC = gr("vh"),
  kC = gr("vw"),
  Zg = {
    ...yn,
    parse: (e) => yn.parse(e) / 100,
    transform: (e) => yn.transform(e * 100),
  },
  za = {
    test: zd("hsl", "hue"),
    parse: wx("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: i, lightness: s, alpha: o = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      yn.transform(tr(i)) +
      ", " +
      yn.transform(tr(s)) +
      ", " +
      tr(lr.transform(o)) +
      ")",
  },
  Kt = {
    test: (e) => Yi.test(e) || Pf.test(e) || za.test(e),
    parse: (e) =>
      Yi.test(e) ? Yi.parse(e) : za.test(e) ? za.parse(e) : Pf.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
        ? Yi.transform(e)
        : za.transform(e),
    getAnimatableNone: (e) => {
      const i = Kt.parse(e);
      return (i.alpha = 0), Kt.transform(i);
    },
  },
  UC =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function BC(e) {
  return (
    isNaN(e) &&
    typeof e == "string" &&
    (e.match(Vd)?.length || 0) + (e.match(UC)?.length || 0) > 0
  );
}
const Tx = "number",
  Ex = "color",
  HC = "var",
  qC = "var(",
  Ig = "${}",
  GC =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ur(e) {
  const i = e.toString(),
    s = [],
    o = { color: [], number: [], var: [] },
    u = [];
  let f = 0;
  const h = i
    .replace(
      GC,
      (m) => (
        Kt.test(m)
          ? (o.color.push(f), u.push(Ex), s.push(Kt.parse(m)))
          : m.startsWith(qC)
          ? (o.var.push(f), u.push(HC), s.push(m))
          : (o.number.push(f), u.push(Tx), s.push(parseFloat(m))),
        ++f,
        Ig
      )
    )
    .split(Ig);
  return { values: s, split: h, indexes: o, types: u };
}
function Ax(e) {
  return ur(e).values;
}
function Rx(e) {
  const { split: i, types: s } = ur(e),
    o = i.length;
  return (u) => {
    let f = "";
    for (let d = 0; d < o; d++)
      if (((f += i[d]), u[d] !== void 0)) {
        const h = s[d];
        h === Tx
          ? (f += tr(u[d]))
          : h === Ex
          ? (f += Kt.transform(u[d]))
          : (f += u[d]);
      }
    return f;
  };
}
const YC = (e) =>
  typeof e == "number" ? 0 : Kt.test(e) ? Kt.getAnimatableNone(e) : e;
function FC(e) {
  const i = Ax(e);
  return Rx(e)(i.map(YC));
}
const en = {
  test: BC,
  parse: Ax,
  createTransformer: Rx,
  getAnimatableNone: FC,
};
function of(e, i, s) {
  return (
    s < 0 && (s += 1),
    s > 1 && (s -= 1),
    s < 1 / 6
      ? e + (i - e) * 6 * s
      : s < 1 / 2
      ? i
      : s < 2 / 3
      ? e + (i - e) * (2 / 3 - s) * 6
      : e
  );
}
function XC({ hue: e, saturation: i, lightness: s, alpha: o }) {
  (e /= 360), (i /= 100), (s /= 100);
  let u = 0,
    f = 0,
    d = 0;
  if (!i) u = f = d = s;
  else {
    const h = s < 0.5 ? s * (1 + i) : s + i - s * i,
      m = 2 * s - h;
    (u = of(m, h, e + 1 / 3)), (f = of(m, h, e)), (d = of(m, h, e - 1 / 3));
  }
  return {
    red: Math.round(u * 255),
    green: Math.round(f * 255),
    blue: Math.round(d * 255),
    alpha: o,
  };
}
function rl(e, i) {
  return (s) => (s > 0 ? i : e);
}
const Ut = (e, i, s) => e + (i - e) * s,
  lf = (e, i, s) => {
    const o = e * e,
      u = s * (i * i - o) + o;
    return u < 0 ? 0 : Math.sqrt(u);
  },
  KC = [Pf, Yi, za],
  QC = (e) => KC.find((i) => i.test(e));
function Wg(e) {
  const i = QC(e);
  if (!i) return !1;
  let s = i.parse(e);
  return i === za && (s = XC(s)), s;
}
const Jg = (e, i) => {
    const s = Wg(e),
      o = Wg(i);
    if (!s || !o) return rl(e, i);
    const u = { ...s };
    return (f) => (
      (u.red = lf(s.red, o.red, f)),
      (u.green = lf(s.green, o.green, f)),
      (u.blue = lf(s.blue, o.blue, f)),
      (u.alpha = Ut(s.alpha, o.alpha, f)),
      Yi.transform(u)
    );
  },
  kf = new Set(["none", "hidden"]);
function ZC(e, i) {
  return kf.has(e) ? (s) => (s <= 0 ? e : i) : (s) => (s >= 1 ? i : e);
}
function IC(e, i) {
  return (s) => Ut(e, i, s);
}
function Ld(e) {
  return typeof e == "number"
    ? IC
    : typeof e == "string"
    ? _d(e)
      ? rl
      : Kt.test(e)
      ? Jg
      : $C
    : Array.isArray(e)
    ? Cx
    : typeof e == "object"
    ? Kt.test(e)
      ? Jg
      : WC
    : rl;
}
function Cx(e, i) {
  const s = [...e],
    o = s.length,
    u = e.map((f, d) => Ld(f)(f, i[d]));
  return (f) => {
    for (let d = 0; d < o; d++) s[d] = u[d](f);
    return s;
  };
}
function WC(e, i) {
  const s = { ...e, ...i },
    o = {};
  for (const u in s)
    e[u] !== void 0 && i[u] !== void 0 && (o[u] = Ld(e[u])(e[u], i[u]));
  return (u) => {
    for (const f in o) s[f] = o[f](u);
    return s;
  };
}
function JC(e, i) {
  const s = [],
    o = { color: 0, var: 0, number: 0 };
  for (let u = 0; u < i.values.length; u++) {
    const f = i.types[u],
      d = e.indexes[f][o[f]],
      h = e.values[d] ?? 0;
    (s[u] = h), o[f]++;
  }
  return s;
}
const $C = (e, i) => {
  const s = en.createTransformer(i),
    o = ur(e),
    u = ur(i);
  return o.indexes.var.length === u.indexes.var.length &&
    o.indexes.color.length === u.indexes.color.length &&
    o.indexes.number.length >= u.indexes.number.length
    ? (kf.has(e) && !u.values.length) || (kf.has(i) && !o.values.length)
      ? ZC(e, i)
      : pr(Cx(JC(o, u), u.values), s)
    : rl(e, i);
};
function Mx(e, i, s) {
  return typeof e == "number" && typeof i == "number" && typeof s == "number"
    ? Ut(e, i, s)
    : Ld(e)(e, i);
}
const tM = (e) => {
    const i = ({ timestamp: s }) => e(s);
    return {
      start: (s = !0) => zt.update(i, s),
      stop: () => bi(i),
      now: () => (re.isProcessing ? re.timestamp : me.now()),
    };
  },
  Ox = (e, i, s = 10) => {
    let o = "";
    const u = Math.max(Math.round(i / s), 2);
    for (let f = 0; f < u; f++)
      o += Math.round(e(f / (u - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${o.substring(0, o.length - 2)})`;
  },
  ol = 2e4;
function Pd(e) {
  let i = 0;
  const s = 50;
  let o = e.next(i);
  for (; !o.done && i < ol; ) (i += s), (o = e.next(i));
  return i >= ol ? 1 / 0 : i;
}
function eM(e, i = 100, s) {
  const o = s({ ...e, keyframes: [0, i] }),
    u = Math.min(Pd(o), ol);
  return {
    type: "keyframes",
    ease: (f) => o.next(u * f).value / i,
    duration: Fe(u),
  };
}
const nM = 5;
function Dx(e, i, s) {
  const o = Math.max(i - nM, 0);
  return lx(s - e(o), i - o);
}
const qt = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  uf = 0.001;
function iM({
  duration: e = qt.duration,
  bounce: i = qt.bounce,
  velocity: s = qt.velocity,
  mass: o = qt.mass,
}) {
  let u,
    f,
    d = 1 - i;
  (d = gn(qt.minDamping, qt.maxDamping, d)),
    (e = gn(qt.minDuration, qt.maxDuration, Fe(e))),
    d < 1
      ? ((u = (p) => {
          const y = p * d,
            v = y * e,
            b = y - s,
            w = Uf(p, d),
            T = Math.exp(-v);
          return uf - (b / w) * T;
        }),
        (f = (p) => {
          const v = p * d * e,
            b = v * s + s,
            w = Math.pow(d, 2) * Math.pow(p, 2) * e,
            T = Math.exp(-v),
            C = Uf(Math.pow(p, 2), d);
          return ((-u(p) + uf > 0 ? -1 : 1) * ((b - w) * T)) / C;
        }))
      : ((u = (p) => {
          const y = Math.exp(-p * e),
            v = (p - s) * e + 1;
          return -uf + y * v;
        }),
        (f = (p) => {
          const y = Math.exp(-p * e),
            v = (s - p) * (e * e);
          return y * v;
        }));
  const h = 5 / e,
    m = sM(u, f, h);
  if (((e = tn(e)), isNaN(m)))
    return { stiffness: qt.stiffness, damping: qt.damping, duration: e };
  {
    const p = Math.pow(m, 2) * o;
    return { stiffness: p, damping: d * 2 * Math.sqrt(o * p), duration: e };
  }
}
const aM = 12;
function sM(e, i, s) {
  let o = s;
  for (let u = 1; u < aM; u++) o = o - e(o) / i(o);
  return o;
}
function Uf(e, i) {
  return e * Math.sqrt(1 - i * i);
}
const rM = ["duration", "bounce"],
  oM = ["stiffness", "damping", "mass"];
function $g(e, i) {
  return i.some((s) => e[s] !== void 0);
}
function lM(e) {
  let i = {
    velocity: qt.velocity,
    stiffness: qt.stiffness,
    damping: qt.damping,
    mass: qt.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!$g(e, oM) && $g(e, rM))
    if (((i.velocity = 0), e.visualDuration)) {
      const s = e.visualDuration,
        o = (2 * Math.PI) / (s * 1.2),
        u = o * o,
        f = 2 * gn(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(u);
      i = { ...i, mass: qt.mass, stiffness: u, damping: f };
    } else {
      const s = iM({ ...e, velocity: 0 });
      (i = { ...i, ...s, mass: qt.mass }), (i.isResolvedFromDuration = !0);
    }
  return i;
}
function ll(e = qt.visualDuration, i = qt.bounce) {
  const s =
    typeof e != "object"
      ? { visualDuration: e, keyframes: [0, 1], bounce: i }
      : e;
  let { restSpeed: o, restDelta: u } = s;
  const f = s.keyframes[0],
    d = s.keyframes[s.keyframes.length - 1],
    h = { done: !1, value: f },
    {
      stiffness: m,
      damping: p,
      mass: y,
      duration: v,
      velocity: b,
      isResolvedFromDuration: w,
    } = lM({ ...s, velocity: -Fe(s.velocity || 0) }),
    T = b || 0,
    C = p / (2 * Math.sqrt(m * y)),
    M = d - f,
    N = Fe(Math.sqrt(m / y)),
    z = Math.abs(M) < 5;
  o || (o = z ? qt.restSpeed.granular : qt.restSpeed.default),
    u || (u = z ? qt.restDelta.granular : qt.restDelta.default);
  let j;
  if (C < 1) {
    const U = Uf(N, C);
    j = (K) => {
      const Z = Math.exp(-C * N * K);
      return (
        d - Z * (((T + C * N * M) / U) * Math.sin(U * K) + M * Math.cos(U * K))
      );
    };
  } else if (C === 1) j = (U) => d - Math.exp(-N * U) * (M + (T + N * M) * U);
  else {
    const U = N * Math.sqrt(C * C - 1);
    j = (K) => {
      const Z = Math.exp(-C * N * K),
        H = Math.min(U * K, 300);
      return (
        d - (Z * ((T + C * N * M) * Math.sinh(H) + U * M * Math.cosh(H))) / U
      );
    };
  }
  const B = {
    calculatedDuration: (w && v) || null,
    next: (U) => {
      const K = j(U);
      if (w) h.done = U >= v;
      else {
        let Z = U === 0 ? T : 0;
        C < 1 && (Z = U === 0 ? tn(T) : Dx(j, U, K));
        const H = Math.abs(Z) <= o,
          tt = Math.abs(d - K) <= u;
        h.done = H && tt;
      }
      return (h.value = h.done ? d : K), h;
    },
    toString: () => {
      const U = Math.min(Pd(B), ol),
        K = Ox((Z) => B.next(U * Z).value, U, 30);
      return U + "ms " + K;
    },
    toTransition: () => {},
  };
  return B;
}
ll.applyToOptions = (e) => {
  const i = eM(e, 100, ll);
  return (
    (e.ease = i.ease), (e.duration = tn(i.duration)), (e.type = "keyframes"), e
  );
};
function Bf({
  keyframes: e,
  velocity: i = 0,
  power: s = 0.8,
  timeConstant: o = 325,
  bounceDamping: u = 10,
  bounceStiffness: f = 500,
  modifyTarget: d,
  min: h,
  max: m,
  restDelta: p = 0.5,
  restSpeed: y,
}) {
  const v = e[0],
    b = { done: !1, value: v },
    w = (H) => (h !== void 0 && H < h) || (m !== void 0 && H > m),
    T = (H) =>
      h === void 0
        ? m
        : m === void 0 || Math.abs(h - H) < Math.abs(m - H)
        ? h
        : m;
  let C = s * i;
  const M = v + C,
    N = d === void 0 ? M : d(M);
  N !== M && (C = N - v);
  const z = (H) => -C * Math.exp(-H / o),
    j = (H) => N + z(H),
    B = (H) => {
      const tt = z(H),
        ut = j(H);
      (b.done = Math.abs(tt) <= p), (b.value = b.done ? N : ut);
    };
  let U, K;
  const Z = (H) => {
    w(b.value) &&
      ((U = H),
      (K = ll({
        keyframes: [b.value, T(b.value)],
        velocity: Dx(j, H, b.value),
        damping: u,
        stiffness: f,
        restDelta: p,
        restSpeed: y,
      })));
  };
  return (
    Z(0),
    {
      calculatedDuration: null,
      next: (H) => {
        let tt = !1;
        return (
          !K && U === void 0 && ((tt = !0), B(H), Z(H)),
          U !== void 0 && H >= U ? K.next(H - U) : (!tt && B(H), b)
        );
      },
    }
  );
}
function uM(e, i, s) {
  const o = [],
    u = s || Pn.mix || Mx,
    f = e.length - 1;
  for (let d = 0; d < f; d++) {
    let h = u(e[d], e[d + 1]);
    if (i) {
      const m = Array.isArray(i) ? i[d] || Xe : i;
      h = pr(m, h);
    }
    o.push(h);
  }
  return o;
}
function cM(e, i, { clamp: s = !0, ease: o, mixer: u } = {}) {
  const f = e.length;
  if ((Od(f === i.length), f === 1)) return () => i[0];
  if (f === 2 && i[0] === i[1]) return () => i[1];
  const d = e[0] === e[1];
  e[0] > e[f - 1] && ((e = [...e].reverse()), (i = [...i].reverse()));
  const h = uM(i, o, u),
    m = h.length,
    p = (y) => {
      if (d && y < e[0]) return i[0];
      let v = 0;
      if (m > 1) for (; v < e.length - 2 && !(y < e[v + 1]); v++);
      const b = or(e[v], e[v + 1], y);
      return h[v](b);
    };
  return s ? (y) => p(gn(e[0], e[f - 1], y)) : p;
}
function fM(e, i) {
  const s = e[e.length - 1];
  for (let o = 1; o <= i; o++) {
    const u = or(0, i, o);
    e.push(Ut(s, 1, u));
  }
}
function dM(e) {
  const i = [0];
  return fM(i, e.length - 1), i;
}
function hM(e, i) {
  return e.map((s) => s * i);
}
function mM(e, i) {
  return e.map(() => i || gx).splice(0, e.length - 1);
}
function er({
  duration: e = 300,
  keyframes: i,
  times: s,
  ease: o = "easeInOut",
}) {
  const u = AC(o) ? o.map(Kg) : Kg(o),
    f = { done: !1, value: i[0] },
    d = hM(s && s.length === i.length ? s : dM(i), e),
    h = cM(d, i, { ease: Array.isArray(u) ? u : mM(i, u) });
  return {
    calculatedDuration: e,
    next: (m) => ((f.value = h(m)), (f.done = m >= e), f),
  };
}
const pM = (e) => e !== null;
function kd(e, { repeat: i, repeatType: s = "loop" }, o, u = 1) {
  const f = e.filter(pM),
    h = u < 0 || (i && s !== "loop" && i % 2 === 1) ? 0 : f.length - 1;
  return !h || o === void 0 ? f[h] : o;
}
const yM = { decay: Bf, inertia: Bf, tween: er, keyframes: er, spring: ll };
function Nx(e) {
  typeof e.type == "string" && (e.type = yM[e.type]);
}
class Ud {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((i) => {
      this.resolve = i;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(i, s) {
    return this.finished.then(i, s);
  }
}
const gM = (e) => e / 100;
class Bd extends Ud {
  constructor(i) {
    super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        const { motionValue: s } = this.options;
        s && s.updatedAt !== me.now() && this.tick(me.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.());
      }),
      (this.options = i),
      this.initAnimation(),
      this.play(),
      i.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: i } = this;
    Nx(i);
    const {
      type: s = er,
      repeat: o = 0,
      repeatDelay: u = 0,
      repeatType: f,
      velocity: d = 0,
    } = i;
    let { keyframes: h } = i;
    const m = s || er;
    m !== er &&
      typeof h[0] != "number" &&
      ((this.mixKeyframes = pr(gM, Mx(h[0], h[1]))), (h = [0, 100]));
    const p = m({ ...i, keyframes: h });
    f === "mirror" &&
      (this.mirroredGenerator = m({
        ...i,
        keyframes: [...h].reverse(),
        velocity: -d,
      })),
      p.calculatedDuration === null && (p.calculatedDuration = Pd(p));
    const { calculatedDuration: y } = p;
    (this.calculatedDuration = y),
      (this.resolvedDuration = y + u),
      (this.totalDuration = this.resolvedDuration * (o + 1) - u),
      (this.generator = p);
  }
  updateTime(i) {
    const s = Math.round(i - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = s);
  }
  tick(i, s = !1) {
    const {
      generator: o,
      totalDuration: u,
      mixKeyframes: f,
      mirroredGenerator: d,
      resolvedDuration: h,
      calculatedDuration: m,
    } = this;
    if (this.startTime === null) return o.next(0);
    const {
      delay: p = 0,
      keyframes: y,
      repeat: v,
      repeatType: b,
      repeatDelay: w,
      type: T,
      onUpdate: C,
      finalKeyframe: M,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, i))
      : this.speed < 0 &&
        (this.startTime = Math.min(i - u / this.speed, this.startTime)),
      s ? (this.currentTime = i) : this.updateTime(i);
    const N = this.currentTime - p * (this.playbackSpeed >= 0 ? 1 : -1),
      z = this.playbackSpeed >= 0 ? N < 0 : N > u;
    (this.currentTime = Math.max(N, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = u);
    let j = this.currentTime,
      B = o;
    if (v) {
      const H = Math.min(this.currentTime, u) / h;
      let tt = Math.floor(H),
        ut = H % 1;
      !ut && H >= 1 && (ut = 1),
        ut === 1 && tt--,
        (tt = Math.min(tt, v + 1)),
        tt % 2 &&
          (b === "reverse"
            ? ((ut = 1 - ut), w && (ut -= w / h))
            : b === "mirror" && (B = d)),
        (j = gn(0, 1, ut) * h);
    }
    const U = z ? { done: !1, value: y[0] } : B.next(j);
    f && !z && (U.value = f(U.value));
    let { done: K } = U;
    !z &&
      m !== null &&
      (K =
        this.playbackSpeed >= 0
          ? this.currentTime >= u
          : this.currentTime <= 0);
    const Z =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && K));
    return (
      Z && T !== Bf && (U.value = kd(y, this.options, M, this.speed)),
      C && C(U.value),
      Z && this.finish(),
      U
    );
  }
  then(i, s) {
    return this.finished.then(i, s);
  }
  get duration() {
    return Fe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: i = 0 } = this.options || {};
    return this.duration + Fe(i);
  }
  get time() {
    return Fe(this.currentTime);
  }
  set time(i) {
    (i = tn(i)),
      (this.currentTime = i),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = i)
        : this.driver &&
          (this.startTime = this.driver.now() - i / this.playbackSpeed),
      this.driver
        ? this.driver.start(!1)
        : ((this.startTime = 0),
          (this.state = "paused"),
          (this.holdTime = i),
          this.tick(i));
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(i) {
    const s = this.playbackSpeed !== i;
    s && this.driver && this.updateTime(me.now()),
      (this.playbackSpeed = i),
      s && this.driver && (this.time = Fe(this.currentTime));
  }
  play() {
    if (this.isStopped) return;
    const { driver: i = tM, startTime: s } = this.options;
    this.driver || (this.driver = i((u) => this.tick(u))),
      this.options.onPlay?.();
    const o = this.driver.now();
    this.state === "finished"
      ? (this.updateFinished(), (this.startTime = o))
      : this.holdTime !== null
      ? (this.startTime = o - this.holdTime)
      : this.startTime || (this.startTime = s ?? o),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    (this.state = "paused"),
      this.updateTime(me.now()),
      (this.holdTime = this.currentTime);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.();
  }
  cancel() {
    (this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.();
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null);
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(i) {
    return (this.startTime = 0), this.tick(i, !0);
  }
  attachTimeline(i) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      this.driver?.stop(),
      i.observe(this)
    );
  }
}
function vM(e) {
  for (let i = 1; i < e.length; i++) e[i] ?? (e[i] = e[i - 1]);
}
const Fi = (e) => (e * 180) / Math.PI,
  Hf = (e) => {
    const i = Fi(Math.atan2(e[1], e[0]));
    return qf(i);
  },
  bM = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: Hf,
    rotateZ: Hf,
    skewX: (e) => Fi(Math.atan(e[1])),
    skewY: (e) => Fi(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  qf = (e) => ((e = e % 360), e < 0 && (e += 360), e),
  tv = Hf,
  ev = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  nv = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  xM = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: ev,
    scaleY: nv,
    scale: (e) => (ev(e) + nv(e)) / 2,
    rotateX: (e) => qf(Fi(Math.atan2(e[6], e[5]))),
    rotateY: (e) => qf(Fi(Math.atan2(-e[2], e[0]))),
    rotateZ: tv,
    rotate: tv,
    skewX: (e) => Fi(Math.atan(e[4])),
    skewY: (e) => Fi(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function Gf(e) {
  return e.includes("scale") ? 1 : 0;
}
function Yf(e, i) {
  if (!e || e === "none") return Gf(i);
  const s = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, u;
  if (s) (o = xM), (u = s);
  else {
    const h = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    (o = bM), (u = h);
  }
  if (!u) return Gf(i);
  const f = o[i],
    d = u[1].split(",").map(wM);
  return typeof f == "function" ? f(d) : d[f];
}
const SM = (e, i) => {
  const { transform: s = "none" } = getComputedStyle(e);
  return Yf(s, i);
};
function wM(e) {
  return parseFloat(e.trim());
}
const Za = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  Ia = new Set(Za),
  iv = (e) => e === Qa || e === it,
  TM = new Set(["x", "y", "z"]),
  EM = Za.filter((e) => !TM.has(e));
function AM(e) {
  const i = [];
  return (
    EM.forEach((s) => {
      const o = e.getValue(s);
      o !== void 0 &&
        (i.push([s, o.get()]), o.set(s.startsWith("scale") ? 1 : 0));
    }),
    i
  );
}
const mi = {
  width: ({ x: e }, { paddingLeft: i = "0", paddingRight: s = "0" }) =>
    e.max - e.min - parseFloat(i) - parseFloat(s),
  height: ({ y: e }, { paddingTop: i = "0", paddingBottom: s = "0" }) =>
    e.max - e.min - parseFloat(i) - parseFloat(s),
  top: (e, { top: i }) => parseFloat(i),
  left: (e, { left: i }) => parseFloat(i),
  bottom: ({ y: e }, { top: i }) => parseFloat(i) + (e.max - e.min),
  right: ({ x: e }, { left: i }) => parseFloat(i) + (e.max - e.min),
  x: (e, { transform: i }) => Yf(i, "x"),
  y: (e, { transform: i }) => Yf(i, "y"),
};
mi.translateX = mi.x;
mi.translateY = mi.y;
const Xi = new Set();
let Ff = !1,
  Xf = !1,
  Kf = !1;
function jx() {
  if (Xf) {
    const e = Array.from(Xi).filter((o) => o.needsMeasurement),
      i = new Set(e.map((o) => o.element)),
      s = new Map();
    i.forEach((o) => {
      const u = AM(o);
      u.length && (s.set(o, u), o.render());
    }),
      e.forEach((o) => o.measureInitialState()),
      i.forEach((o) => {
        o.render();
        const u = s.get(o);
        u &&
          u.forEach(([f, d]) => {
            o.getValue(f)?.set(d);
          });
      }),
      e.forEach((o) => o.measureEndState()),
      e.forEach((o) => {
        o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
      });
  }
  (Xf = !1), (Ff = !1), Xi.forEach((e) => e.complete(Kf)), Xi.clear();
}
function _x() {
  Xi.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Xf = !0);
  });
}
function RM() {
  (Kf = !0), _x(), jx(), (Kf = !1);
}
class Hd {
  constructor(i, s, o, u, f, d = !1) {
    (this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...i]),
      (this.onComplete = s),
      (this.name = o),
      (this.motionValue = u),
      (this.element = f),
      (this.isAsync = d);
  }
  scheduleResolve() {
    (this.state = "scheduled"),
      this.isAsync
        ? (Xi.add(this),
          Ff || ((Ff = !0), zt.read(_x), zt.resolveKeyframes(jx)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: i,
      name: s,
      element: o,
      motionValue: u,
    } = this;
    if (i[0] === null) {
      const f = u?.get(),
        d = i[i.length - 1];
      if (f !== void 0) i[0] = f;
      else if (o && s) {
        const h = o.readValue(s, d);
        h != null && (i[0] = h);
      }
      i[0] === void 0 && (i[0] = d), u && f === void 0 && u.set(i[0]);
    }
    vM(i);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(i = !1) {
    (this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, i),
      Xi.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Xi.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const CM = (e) => e.startsWith("--");
function Vx(e, i, s) {
  CM(i) ? e.style.setProperty(i, s) : (e.style[i] = s);
}
const MM = {};
function zx(e, i) {
  const s = ox(e);
  return () => MM[i] ?? s();
}
const OM = zx(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  Lx = zx(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Js = ([e, i, s, o]) => `cubic-bezier(${e}, ${i}, ${s}, ${o})`,
  av = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Js([0, 0.65, 0.55, 1]),
    circOut: Js([0.55, 0, 1, 0.45]),
    backIn: Js([0.31, 0.01, 0.66, -0.59]),
    backOut: Js([0.33, 1.53, 0.69, 0.99]),
  };
function Px(e, i) {
  if (e)
    return typeof e == "function"
      ? Lx()
        ? Ox(e, i)
        : "ease-out"
      : vx(e)
      ? Js(e)
      : Array.isArray(e)
      ? e.map((s) => Px(s, i) || av.easeOut)
      : av[e];
}
function DM(
  e,
  i,
  s,
  {
    delay: o = 0,
    duration: u = 300,
    repeat: f = 0,
    repeatType: d = "loop",
    ease: h = "easeOut",
    times: m,
  } = {},
  p = void 0
) {
  const y = { [i]: s };
  m && (y.offset = m);
  const v = Px(h, u);
  Array.isArray(v) && (y.easing = v);
  const b = {
    delay: o,
    duration: u,
    easing: Array.isArray(v) ? "linear" : v,
    fill: "both",
    iterations: f + 1,
    direction: d === "reverse" ? "alternate" : "normal",
  };
  return p && (b.pseudoElement = p), e.animate(y, b);
}
function kx(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function NM({ type: e, ...i }) {
  return kx(e) && Lx()
    ? e.applyToOptions(i)
    : (i.duration ?? (i.duration = 300), i.ease ?? (i.ease = "easeOut"), i);
}
class Ux extends Ud {
  constructor(i) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !i)
    )
      return;
    const {
      element: s,
      name: o,
      keyframes: u,
      pseudoElement: f,
      allowFlatten: d = !1,
      finalKeyframe: h,
      onComplete: m,
    } = i;
    (this.isPseudoElement = !!f),
      (this.allowFlatten = d),
      (this.options = i),
      Od(typeof i.type != "string");
    const p = NM(i);
    (this.animation = DM(s, o, u, p, f)),
      p.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !f)) {
          const y = kd(u, this.options, h, this.speed);
          this.updateMotionValue && this.updateMotionValue(y),
            Vx(s, o, y),
            this.animation.cancel();
        }
        m?.(), this.notifyFinished();
      });
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: i } = this;
    i === "idle" ||
      i === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    const i = this.options?.element;
    !this.isPseudoElement && i?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const i = this.animation.effect?.getComputedTiming?.().duration || 0;
    return Fe(Number(i));
  }
  get iterationDuration() {
    const { delay: i = 0 } = this.options || {};
    return this.duration + Fe(i);
  }
  get time() {
    return Fe(Number(this.animation.currentTime) || 0);
  }
  set time(i) {
    const s = this.finishedTime !== null;
    (this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = tn(i)),
      s && this.animation.pause();
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(i) {
    i < 0 && (this.finishedTime = null), (this.animation.playbackRate = i);
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(i) {
    this.manualStartTime = this.animation.startTime = i;
  }
  attachTimeline({ timeline: i, rangeStart: s, rangeEnd: o, observe: u }) {
    return (
      this.allowFlatten &&
        this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      i && OM()
        ? ((this.animation.timeline = i),
          s && (this.animation.rangeStart = s),
          o && (this.animation.rangeEnd = o),
          Xe)
        : u(this)
    );
  }
}
const Bx = { anticipate: mx, backInOut: hx, circInOut: yx };
function jM(e) {
  return e in Bx;
}
function _M(e) {
  typeof e.ease == "string" && jM(e.ease) && (e.ease = Bx[e.ease]);
}
const cf = 10;
class VM extends Ux {
  constructor(i) {
    _M(i),
      Nx(i),
      super(i),
      i.startTime !== void 0 && (this.startTime = i.startTime),
      (this.options = i);
  }
  updateMotionValue(i) {
    const {
      motionValue: s,
      onUpdate: o,
      onComplete: u,
      element: f,
      ...d
    } = this.options;
    if (!s) return;
    if (i !== void 0) {
      s.set(i);
      return;
    }
    const h = new Bd({ ...d, autoplay: !1 }),
      m = Math.max(cf, me.now() - this.startTime),
      p = gn(0, cf, m - cf),
      y = h.sample(m).value,
      { name: v } = this.options;
    f && v && Vx(f, v, y),
      s.setWithVelocity(h.sample(Math.max(0, m - p)).value, y, p),
      h.stop();
  }
}
const sv = (e, i) =>
  i === "zIndex"
    ? !1
    : !!(
        typeof e == "number" ||
        Array.isArray(e) ||
        (typeof e == "string" &&
          (en.test(e) || e === "0") &&
          !e.startsWith("url("))
      );
function zM(e) {
  const i = e[0];
  if (e.length === 1) return !0;
  for (let s = 0; s < e.length; s++) if (e[s] !== i) return !0;
}
function LM(e, i, s, o) {
  const u = e[0];
  if (u === null) return !1;
  if (i === "display" || i === "visibility") return !0;
  const f = e[e.length - 1],
    d = sv(u, i),
    h = sv(f, i);
  return !d || !h ? !1 : zM(e) || ((s === "spring" || kx(s)) && o);
}
function Qf(e) {
  (e.duration = 0), (e.type = "keyframes");
}
const PM = new Set(["opacity", "clipPath", "filter", "transform"]),
  kM = ox(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function UM(e) {
  const {
    motionValue: i,
    name: s,
    repeatDelay: o,
    repeatType: u,
    damping: f,
    type: d,
  } = e;
  if (!(i?.owner?.current instanceof HTMLElement)) return !1;
  const { onUpdate: m, transformTemplate: p } = i.owner.getProps();
  return (
    kM() &&
    s &&
    PM.has(s) &&
    (s !== "transform" || !p) &&
    !m &&
    !o &&
    u !== "mirror" &&
    f !== 0 &&
    d !== "inertia"
  );
}
const BM = 40;
class HM extends Ud {
  constructor({
    autoplay: i = !0,
    delay: s = 0,
    type: o = "keyframes",
    repeat: u = 0,
    repeatDelay: f = 0,
    repeatType: d = "loop",
    keyframes: h,
    name: m,
    motionValue: p,
    element: y,
    ...v
  }) {
    super(),
      (this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel();
      }),
      (this.createdAt = me.now());
    const b = {
        autoplay: i,
        delay: s,
        type: o,
        repeat: u,
        repeatDelay: f,
        repeatType: d,
        name: m,
        motionValue: p,
        element: y,
        ...v,
      },
      w = y?.KeyframeResolver || Hd;
    (this.keyframeResolver = new w(
      h,
      (T, C, M) => this.onKeyframesResolved(T, C, b, !M),
      m,
      p,
      y
    )),
      this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(i, s, o, u) {
    this.keyframeResolver = void 0;
    const {
      name: f,
      type: d,
      velocity: h,
      delay: m,
      isHandoff: p,
      onUpdate: y,
    } = o;
    (this.resolvedAt = me.now()),
      LM(i, f, d, h) ||
        ((Pn.instantAnimations || !m) && y?.(kd(i, o, s)),
        (i[0] = i[i.length - 1]),
        Qf(o),
        (o.repeat = 0));
    const b = {
        startTime: u
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > BM
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: s,
        ...o,
        keyframes: i,
      },
      w = !p && UM(b),
      T = b.motionValue?.owner?.current,
      C = w ? new VM({ ...b, element: T }) : new Bd(b);
    C.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(Xe),
      this.pendingTimeline &&
        ((this.stopTimeline = C.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = C);
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(i, s) {
    return this.finished.finally(i).then(() => {});
  }
  get animation() {
    return (
      this._animation || (this.keyframeResolver?.resume(), RM()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(i) {
    this.animation.time = i;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(i) {
    this.animation.speed = i;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(i) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(i))
        : (this.pendingTimeline = i),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function Hx(e, i, s, o = 0, u = 1) {
  const f = Array.from(e)
      .sort((p, y) => p.sortNodePosition(y))
      .indexOf(i),
    d = e.size,
    h = (d - 1) * o;
  return typeof s == "function" ? s(f, d) : u === 1 ? f * o : h - f * o;
}
const qM = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function GM(e) {
  const i = qM.exec(e);
  if (!i) return [,];
  const [, s, o, u] = i;
  return [`--${s ?? o}`, u];
}
function qx(e, i, s = 1) {
  const [o, u] = GM(e);
  if (!o) return;
  const f = window.getComputedStyle(i).getPropertyValue(o);
  if (f) {
    const d = f.trim();
    return ax(d) ? parseFloat(d) : d;
  }
  return _d(u) ? qx(u, i, s + 1) : u;
}
const YM = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  FM = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  XM = { type: "keyframes", duration: 0.8 },
  KM = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  QM = (e, { keyframes: i }) =>
    i.length > 2
      ? XM
      : Ia.has(e)
      ? e.startsWith("scale")
        ? FM(i[1])
        : YM
      : KM,
  ZM = (e) => e !== null;
function IM(e, { repeat: i, repeatType: s = "loop" }, o) {
  const u = e.filter(ZM),
    f = i && s !== "loop" && i % 2 === 1 ? 0 : u.length - 1;
  return u[f];
}
function Gx(e, i) {
  if (e?.inherit && i) {
    const { inherit: s, ...o } = e;
    return { ...i, ...o };
  }
  return e;
}
function qd(e, i) {
  const s = e?.[i] ?? e?.default ?? e;
  return s !== e ? Gx(s, e) : s;
}
function WM({
  when: e,
  delay: i,
  delayChildren: s,
  staggerChildren: o,
  staggerDirection: u,
  repeat: f,
  repeatType: d,
  repeatDelay: h,
  from: m,
  elapsed: p,
  ...y
}) {
  return !!Object.keys(y).length;
}
const Gd =
  (e, i, s, o = {}, u, f) =>
  (d) => {
    const h = qd(o, e) || {},
      m = h.delay || o.delay || 0;
    let { elapsed: p = 0 } = o;
    p = p - tn(m);
    const y = {
      keyframes: Array.isArray(s) ? s : [null, s],
      ease: "easeOut",
      velocity: i.getVelocity(),
      ...h,
      delay: -p,
      onUpdate: (b) => {
        i.set(b), h.onUpdate && h.onUpdate(b);
      },
      onComplete: () => {
        d(), h.onComplete && h.onComplete();
      },
      name: e,
      motionValue: i,
      element: f ? void 0 : u,
    };
    WM(h) || Object.assign(y, QM(e, y)),
      y.duration && (y.duration = tn(y.duration)),
      y.repeatDelay && (y.repeatDelay = tn(y.repeatDelay)),
      y.from !== void 0 && (y.keyframes[0] = y.from);
    let v = !1;
    if (
      ((y.type === !1 || (y.duration === 0 && !y.repeatDelay)) &&
        (Qf(y), y.delay === 0 && (v = !0)),
      (Pn.instantAnimations || Pn.skipAnimations || u?.shouldSkipAnimations) &&
        ((v = !0), Qf(y), (y.delay = 0)),
      (y.allowFlatten = !h.type && !h.ease),
      v && !f && i.get() !== void 0)
    ) {
      const b = IM(y.keyframes, h);
      if (b !== void 0) {
        zt.update(() => {
          y.onUpdate(b), y.onComplete();
        });
        return;
      }
    }
    return h.isSync ? new Bd(y) : new HM(y);
  };
function rv(e) {
  const i = [{}, {}];
  return (
    e?.values.forEach((s, o) => {
      (i[0][o] = s.get()), (i[1][o] = s.getVelocity());
    }),
    i
  );
}
function Yd(e, i, s, o) {
  if (typeof i == "function") {
    const [u, f] = rv(o);
    i = i(s !== void 0 ? s : e.custom, u, f);
  }
  if (
    (typeof i == "string" && (i = e.variants && e.variants[i]),
    typeof i == "function")
  ) {
    const [u, f] = rv(o);
    i = i(s !== void 0 ? s : e.custom, u, f);
  }
  return i;
}
function Ha(e, i, s) {
  const o = e.getProps();
  return Yd(o, i, s !== void 0 ? s : o.custom, e);
}
const Yx = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...Za,
  ]),
  ov = 30,
  JM = (e) => !isNaN(parseFloat(e));
class $M {
  constructor(i, s = {}) {
    (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (o) => {
        const u = me.now();
        if (
          (this.updatedAt !== u && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(o),
          this.current !== this.prev &&
            (this.events.change?.notify(this.current), this.dependents))
        )
          for (const f of this.dependents) f.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(i),
      (this.owner = s.owner);
  }
  setCurrent(i) {
    (this.current = i),
      (this.updatedAt = me.now()),
      this.canTrackVelocity === null &&
        i !== void 0 &&
        (this.canTrackVelocity = JM(this.current));
  }
  setPrevFrameValue(i = this.current) {
    (this.prevFrameValue = i), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(i) {
    return this.on("change", i);
  }
  on(i, s) {
    this.events[i] || (this.events[i] = new Dd());
    const o = this.events[i].add(s);
    return i === "change"
      ? () => {
          o(),
            zt.read(() => {
              this.events.change.getSize() || this.stop();
            });
        }
      : o;
  }
  clearListeners() {
    for (const i in this.events) this.events[i].clear();
  }
  attach(i, s) {
    (this.passiveEffect = i), (this.stopPassiveEffect = s);
  }
  set(i) {
    this.passiveEffect
      ? this.passiveEffect(i, this.updateAndNotify)
      : this.updateAndNotify(i);
  }
  setWithVelocity(i, s, o) {
    this.set(s),
      (this.prev = void 0),
      (this.prevFrameValue = i),
      (this.prevUpdatedAt = this.updatedAt - o);
  }
  jump(i, s = !0) {
    this.updateAndNotify(i),
      (this.prev = i),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      s && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(i) {
    this.dependents || (this.dependents = new Set()), this.dependents.add(i);
  }
  removeDependent(i) {
    this.dependents && this.dependents.delete(i);
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const i = me.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      i - this.updatedAt > ov
    )
      return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, ov);
    return lx(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
  }
  start(i) {
    return (
      this.stop(),
      new Promise((s) => {
        (this.hasAnimated = !0),
          (this.animation = i(s)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Ya(e, i) {
  return new $M(e, i);
}
const Zf = (e) => Array.isArray(e);
function tO(e, i, s) {
  e.hasValue(i) ? e.getValue(i).set(s) : e.addValue(i, Ya(s));
}
function eO(e) {
  return Zf(e) ? e[e.length - 1] || 0 : e;
}
function nO(e, i) {
  const s = Ha(e, i);
  let { transitionEnd: o = {}, transition: u = {}, ...f } = s || {};
  f = { ...f, ...o };
  for (const d in f) {
    const h = eO(f[d]);
    tO(e, d, h);
  }
}
const ce = (e) => !!(e && e.getVelocity);
function iO(e) {
  return !!(ce(e) && e.add);
}
function If(e, i) {
  const s = e.getValue("willChange");
  if (iO(s)) return s.add(i);
  if (!s && Pn.WillChange) {
    const o = new Pn.WillChange("auto");
    e.addValue("willChange", o), o.add(i);
  }
}
function Fd(e) {
  return e.replace(/([A-Z])/g, (i) => `-${i.toLowerCase()}`);
}
const aO = "framerAppearId",
  Fx = "data-" + Fd(aO);
function Xx(e) {
  return e.props[Fx];
}
function sO({ protectedKeys: e, needsAnimating: i }, s) {
  const o = e.hasOwnProperty(s) && i[s] !== !0;
  return (i[s] = !1), o;
}
function Kx(e, i, { delay: s = 0, transitionOverride: o, type: u } = {}) {
  let { transition: f, transitionEnd: d, ...h } = i;
  const m = e.getDefaultTransition();
  f = f ? Gx(f, m) : m;
  const p = f?.reduceMotion;
  o && (f = o);
  const y = [],
    v = u && e.animationState && e.animationState.getState()[u];
  for (const b in h) {
    const w = e.getValue(b, e.latestValues[b] ?? null),
      T = h[b];
    if (T === void 0 || (v && sO(v, b))) continue;
    const C = { delay: s, ...qd(f || {}, b) },
      M = w.get();
    if (
      M !== void 0 &&
      !w.isAnimating &&
      !Array.isArray(T) &&
      T === M &&
      !C.velocity
    )
      continue;
    let N = !1;
    if (window.MotionHandoffAnimation) {
      const B = Xx(e);
      if (B) {
        const U = window.MotionHandoffAnimation(B, b, zt);
        U !== null && ((C.startTime = U), (N = !0));
      }
    }
    If(e, b);
    const z = p ?? e.shouldReduceMotion;
    w.start(Gd(b, w, T, z && Yx.has(b) ? { type: !1 } : C, e, N));
    const j = w.animation;
    j && y.push(j);
  }
  if (d) {
    const b = () =>
      zt.update(() => {
        d && nO(e, d);
      });
    y.length ? Promise.all(y).then(b) : b();
  }
  return y;
}
function Wf(e, i, s = {}) {
  const o = Ha(e, i, s.type === "exit" ? e.presenceContext?.custom : void 0);
  let { transition: u = e.getDefaultTransition() || {} } = o || {};
  s.transitionOverride && (u = s.transitionOverride);
  const f = o ? () => Promise.all(Kx(e, o, s)) : () => Promise.resolve(),
    d =
      e.variantChildren && e.variantChildren.size
        ? (m = 0) => {
            const {
              delayChildren: p = 0,
              staggerChildren: y,
              staggerDirection: v,
            } = u;
            return rO(e, i, m, p, y, v, s);
          }
        : () => Promise.resolve(),
    { when: h } = u;
  if (h) {
    const [m, p] = h === "beforeChildren" ? [f, d] : [d, f];
    return m().then(() => p());
  } else return Promise.all([f(), d(s.delay)]);
}
function rO(e, i, s = 0, o = 0, u = 0, f = 1, d) {
  const h = [];
  for (const m of e.variantChildren)
    m.notify("AnimationStart", i),
      h.push(
        Wf(m, i, {
          ...d,
          delay:
            s +
            (typeof o == "function" ? 0 : o) +
            Hx(e.variantChildren, m, o, u, f),
        }).then(() => m.notify("AnimationComplete", i))
      );
  return Promise.all(h);
}
function oO(e, i, s = {}) {
  e.notify("AnimationStart", i);
  let o;
  if (Array.isArray(i)) {
    const u = i.map((f) => Wf(e, f, s));
    o = Promise.all(u);
  } else if (typeof i == "string") o = Wf(e, i, s);
  else {
    const u = typeof i == "function" ? Ha(e, i, s.custom) : i;
    o = Promise.all(Kx(e, u, s));
  }
  return o.then(() => {
    e.notify("AnimationComplete", i);
  });
}
const lO = { test: (e) => e === "auto", parse: (e) => e },
  Qx = (e) => (i) => i.test(e),
  Zx = [Qa, it, yn, hi, kC, PC, lO],
  lv = (e) => Zx.find(Qx(e));
function uO(e) {
  return typeof e == "number"
    ? e === 0
    : e !== null
    ? e === "none" || e === "0" || rx(e)
    : !0;
}
const cO = new Set(["brightness", "contrast", "saturate", "opacity"]);
function fO(e) {
  const [i, s] = e.slice(0, -1).split("(");
  if (i === "drop-shadow") return e;
  const [o] = s.match(Vd) || [];
  if (!o) return e;
  const u = s.replace(o, "");
  let f = cO.has(i) ? 1 : 0;
  return o !== s && (f *= 100), i + "(" + f + u + ")";
}
const dO = /\b([a-z-]*)\(.*?\)/gu,
  Jf = {
    ...en,
    getAnimatableNone: (e) => {
      const i = e.match(dO);
      return i ? i.map(fO).join(" ") : e;
    },
  },
  $f = {
    ...en,
    getAnimatableNone: (e) => {
      const i = en.parse(e);
      return en.createTransformer(e)(
        i.map((o) =>
          typeof o == "number"
            ? 0
            : typeof o == "object"
            ? { ...o, alpha: 1 }
            : o
        )
      );
    },
  },
  uv = { ...Qa, transform: Math.round },
  hO = {
    rotate: hi,
    rotateX: hi,
    rotateY: hi,
    rotateZ: hi,
    scale: Ho,
    scaleX: Ho,
    scaleY: Ho,
    scaleZ: Ho,
    skew: hi,
    skewX: hi,
    skewY: hi,
    distance: it,
    translateX: it,
    translateY: it,
    translateZ: it,
    x: it,
    y: it,
    z: it,
    perspective: it,
    transformPerspective: it,
    opacity: lr,
    originX: Zg,
    originY: Zg,
    originZ: it,
  },
  Xd = {
    borderWidth: it,
    borderTopWidth: it,
    borderRightWidth: it,
    borderBottomWidth: it,
    borderLeftWidth: it,
    borderRadius: it,
    borderTopLeftRadius: it,
    borderTopRightRadius: it,
    borderBottomRightRadius: it,
    borderBottomLeftRadius: it,
    width: it,
    maxWidth: it,
    height: it,
    maxHeight: it,
    top: it,
    right: it,
    bottom: it,
    left: it,
    inset: it,
    insetBlock: it,
    insetBlockStart: it,
    insetBlockEnd: it,
    insetInline: it,
    insetInlineStart: it,
    insetInlineEnd: it,
    padding: it,
    paddingTop: it,
    paddingRight: it,
    paddingBottom: it,
    paddingLeft: it,
    paddingBlock: it,
    paddingBlockStart: it,
    paddingBlockEnd: it,
    paddingInline: it,
    paddingInlineStart: it,
    paddingInlineEnd: it,
    margin: it,
    marginTop: it,
    marginRight: it,
    marginBottom: it,
    marginLeft: it,
    marginBlock: it,
    marginBlockStart: it,
    marginBlockEnd: it,
    marginInline: it,
    marginInlineStart: it,
    marginInlineEnd: it,
    fontSize: it,
    backgroundPositionX: it,
    backgroundPositionY: it,
    ...hO,
    zIndex: uv,
    fillOpacity: lr,
    strokeOpacity: lr,
    numOctaves: uv,
  },
  mO = {
    ...Xd,
    color: Kt,
    backgroundColor: Kt,
    outlineColor: Kt,
    fill: Kt,
    stroke: Kt,
    borderColor: Kt,
    borderTopColor: Kt,
    borderRightColor: Kt,
    borderBottomColor: Kt,
    borderLeftColor: Kt,
    filter: Jf,
    WebkitFilter: Jf,
    mask: $f,
    WebkitMask: $f,
  },
  Ix = (e) => mO[e],
  pO = new Set([Jf, $f]);
function Wx(e, i) {
  let s = Ix(e);
  return (
    pO.has(s) || (s = en), s.getAnimatableNone ? s.getAnimatableNone(i) : void 0
  );
}
const yO = new Set(["auto", "none", "0"]);
function gO(e, i, s) {
  let o = 0,
    u;
  for (; o < e.length && !u; ) {
    const f = e[o];
    typeof f == "string" && !yO.has(f) && ur(f).values.length && (u = e[o]),
      o++;
  }
  if (u && s) for (const f of i) e[f] = Wx(s, u);
}
class vO extends Hd {
  constructor(i, s, o, u, f) {
    super(i, s, o, u, f, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: i, element: s, name: o } = this;
    if (!s || !s.current) return;
    super.readKeyframes();
    for (let y = 0; y < i.length; y++) {
      let v = i[y];
      if (typeof v == "string" && ((v = v.trim()), _d(v))) {
        const b = qx(v, s.current);
        b !== void 0 && (i[y] = b),
          y === i.length - 1 && (this.finalKeyframe = v);
      }
    }
    if ((this.resolveNoneKeyframes(), !Yx.has(o) || i.length !== 2)) return;
    const [u, f] = i,
      d = lv(u),
      h = lv(f),
      m = Qg(u),
      p = Qg(f);
    if (m !== p && mi[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (d !== h)
      if (iv(d) && iv(h))
        for (let y = 0; y < i.length; y++) {
          const v = i[y];
          typeof v == "string" && (i[y] = parseFloat(v));
        }
      else mi[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: i, name: s } = this,
      o = [];
    for (let u = 0; u < i.length; u++) (i[u] === null || uO(i[u])) && o.push(u);
    o.length && gO(i, o, s);
  }
  measureInitialState() {
    const { element: i, unresolvedKeyframes: s, name: o } = this;
    if (!i || !i.current) return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = mi[o](
        i.measureViewportBox(),
        window.getComputedStyle(i.current)
      )),
      (s[0] = this.measuredOrigin);
    const u = s[s.length - 1];
    u !== void 0 && i.getValue(o, u).jump(u, !1);
  }
  measureEndState() {
    const { element: i, name: s, unresolvedKeyframes: o } = this;
    if (!i || !i.current) return;
    const u = i.getValue(s);
    u && u.jump(this.measuredOrigin, !1);
    const f = o.length - 1,
      d = o[f];
    (o[f] = mi[s](i.measureViewportBox(), window.getComputedStyle(i.current))),
      d !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = d),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([h, m]) => {
          i.getValue(h).set(m);
        }),
      this.resolveNoneKeyframes();
  }
}
const bO = new Set(["opacity", "clipPath", "filter", "transform"]);
function Jx(e, i, s) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    let o = document;
    const u = s?.[e] ?? o.querySelectorAll(e);
    return u ? Array.from(u) : [];
  }
  return Array.from(e).filter((o) => o != null);
}
const $x = (e, i) => (i && typeof e == "number" ? i.transform(e) : e);
function xO(e) {
  return sx(e) && "offsetHeight" in e;
}
const { schedule: Kd } = bx(queueMicrotask, !1),
  Je = { x: !1, y: !1 };
function t1() {
  return Je.x || Je.y;
}
function SO(e) {
  return e === "x" || e === "y"
    ? Je[e]
      ? null
      : ((Je[e] = !0),
        () => {
          Je[e] = !1;
        })
    : Je.x || Je.y
    ? null
    : ((Je.x = Je.y = !0),
      () => {
        Je.x = Je.y = !1;
      });
}
function e1(e, i) {
  const s = Jx(e),
    o = new AbortController(),
    u = { passive: !0, ...i, signal: o.signal };
  return [s, u, () => o.abort()];
}
function wO(e) {
  return !(e.pointerType === "touch" || t1());
}
function TO(e, i, s = {}) {
  const [o, u, f] = e1(e, s);
  return (
    o.forEach((d) => {
      let h = !1,
        m = !1,
        p;
      const y = () => {
          d.removeEventListener("pointerleave", T);
        },
        v = (M) => {
          p && (p(M), (p = void 0)), y();
        },
        b = (M) => {
          (h = !1),
            window.removeEventListener("pointerup", b),
            window.removeEventListener("pointercancel", b),
            m && ((m = !1), v(M));
        },
        w = () => {
          (h = !0),
            window.addEventListener("pointerup", b, u),
            window.addEventListener("pointercancel", b, u);
        },
        T = (M) => {
          if (M.pointerType !== "touch") {
            if (h) {
              m = !0;
              return;
            }
            v(M);
          }
        },
        C = (M) => {
          if (!wO(M)) return;
          m = !1;
          const N = i(d, M);
          typeof N == "function" &&
            ((p = N), d.addEventListener("pointerleave", T, u));
        };
      d.addEventListener("pointerenter", C, u),
        d.addEventListener("pointerdown", w, u);
    }),
    f
  );
}
const n1 = (e, i) => (i ? (e === i ? !0 : n1(e, i.parentElement)) : !1),
  Qd = (e) =>
    e.pointerType === "mouse"
      ? typeof e.button != "number" || e.button <= 0
      : e.isPrimary !== !1,
  EO = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function AO(e) {
  return EO.has(e.tagName) || e.isContentEditable === !0;
}
const RO = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function CO(e) {
  return RO.has(e.tagName) || e.isContentEditable === !0;
}
const Ko = new WeakSet();
function cv(e) {
  return (i) => {
    i.key === "Enter" && e(i);
  };
}
function ff(e, i) {
  e.dispatchEvent(
    new PointerEvent("pointer" + i, { isPrimary: !0, bubbles: !0 })
  );
}
const MO = (e, i) => {
  const s = e.currentTarget;
  if (!s) return;
  const o = cv(() => {
    if (Ko.has(s)) return;
    ff(s, "down");
    const u = cv(() => {
        ff(s, "up");
      }),
      f = () => ff(s, "cancel");
    s.addEventListener("keyup", u, i), s.addEventListener("blur", f, i);
  });
  s.addEventListener("keydown", o, i),
    s.addEventListener("blur", () => s.removeEventListener("keydown", o), i);
};
function fv(e) {
  return Qd(e) && !t1();
}
const dv = new WeakSet();
function OO(e, i, s = {}) {
  const [o, u, f] = e1(e, s),
    d = (h) => {
      const m = h.currentTarget;
      if (!fv(h) || dv.has(h)) return;
      Ko.add(m), s.stopPropagation && dv.add(h);
      const p = i(m, h),
        y = (w, T) => {
          window.removeEventListener("pointerup", v),
            window.removeEventListener("pointercancel", b),
            Ko.has(m) && Ko.delete(m),
            fv(w) && typeof p == "function" && p(w, { success: T });
        },
        v = (w) => {
          y(
            w,
            m === window ||
              m === document ||
              s.useGlobalTarget ||
              n1(m, w.target)
          );
        },
        b = (w) => {
          y(w, !1);
        };
      window.addEventListener("pointerup", v, u),
        window.addEventListener("pointercancel", b, u);
    };
  return (
    o.forEach((h) => {
      (s.useGlobalTarget ? window : h).addEventListener("pointerdown", d, u),
        xO(h) &&
          (h.addEventListener("focus", (p) => MO(p, u)),
          !AO(h) && !h.hasAttribute("tabindex") && (h.tabIndex = 0));
    }),
    f
  );
}
function Zd(e) {
  return sx(e) && "ownerSVGElement" in e;
}
const Qo = new WeakMap();
let Zo;
const i1 = (e, i, s) => (o, u) =>
    u && u[0]
      ? u[0][e + "Size"]
      : Zd(o) && "getBBox" in o
      ? o.getBBox()[i]
      : o[s],
  DO = i1("inline", "width", "offsetWidth"),
  NO = i1("block", "height", "offsetHeight");
function jO({ target: e, borderBoxSize: i }) {
  Qo.get(e)?.forEach((s) => {
    s(e, {
      get width() {
        return DO(e, i);
      },
      get height() {
        return NO(e, i);
      },
    });
  });
}
function _O(e) {
  e.forEach(jO);
}
function VO() {
  typeof ResizeObserver > "u" || (Zo = new ResizeObserver(_O));
}
function zO(e, i) {
  Zo || VO();
  const s = Jx(e);
  return (
    s.forEach((o) => {
      let u = Qo.get(o);
      u || ((u = new Set()), Qo.set(o, u)), u.add(i), Zo?.observe(o);
    }),
    () => {
      s.forEach((o) => {
        const u = Qo.get(o);
        u?.delete(i), u?.size || Zo?.unobserve(o);
      });
    }
  );
}
const Io = new Set();
let La;
function LO() {
  (La = () => {
    const e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    Io.forEach((i) => i(e));
  }),
    window.addEventListener("resize", La);
}
function PO(e) {
  return (
    Io.add(e),
    La || LO(),
    () => {
      Io.delete(e),
        !Io.size &&
          typeof La == "function" &&
          (window.removeEventListener("resize", La), (La = void 0));
    }
  );
}
function hv(e, i) {
  return typeof e == "function" ? PO(e) : zO(e, i);
}
function kO(e) {
  return Zd(e) && e.tagName === "svg";
}
const UO = [...Zx, Kt, en],
  BO = (e) => UO.find(Qx(e)),
  mv = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  Pa = () => ({ x: mv(), y: mv() }),
  pv = () => ({ min: 0, max: 0 }),
  Wt = () => ({ x: pv(), y: pv() }),
  HO = new WeakMap();
function Ol(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function cr(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Id = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  Wd = ["initial", ...Id];
function Dl(e) {
  return Ol(e.animate) || Wd.some((i) => cr(e[i]));
}
function a1(e) {
  return !!(Dl(e) || e.variants);
}
function qO(e, i, s) {
  for (const o in i) {
    const u = i[o],
      f = s[o];
    if (ce(u)) e.addValue(o, u);
    else if (ce(f)) e.addValue(o, Ya(u, { owner: e }));
    else if (f !== u)
      if (e.hasValue(o)) {
        const d = e.getValue(o);
        d.liveStyle === !0 ? d.jump(u) : d.hasAnimated || d.set(u);
      } else {
        const d = e.getStaticValue(o);
        e.addValue(o, Ya(d !== void 0 ? d : u, { owner: e }));
      }
  }
  for (const o in s) i[o] === void 0 && e.removeValue(o);
  return i;
}
const td = { current: null },
  s1 = { current: !1 },
  GO = typeof window < "u";
function YO() {
  if (((s1.current = !0), !!GO))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        i = () => (td.current = e.matches);
      e.addEventListener("change", i), i();
    } else td.current = !1;
}
const yv = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let ul = {};
function r1(e) {
  ul = e;
}
function FO() {
  return ul;
}
class XO {
  scrapeMotionValuesFromProps(i, s, o) {
    return {};
  }
  constructor(
    {
      parent: i,
      props: s,
      presenceContext: o,
      reducedMotionConfig: u,
      skipAnimations: f,
      blockInitialAnimation: d,
      visualState: h,
    },
    m = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.shouldSkipAnimations = !1),
      (this.values = new Map()),
      (this.KeyframeResolver = Hd),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.hasBeenMounted = !1),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const w = me.now();
        this.renderScheduledAt < w &&
          ((this.renderScheduledAt = w), zt.render(this.render, !1, !0));
      });
    const { latestValues: p, renderState: y } = h;
    (this.latestValues = p),
      (this.baseTarget = { ...p }),
      (this.initialValues = s.initial ? { ...p } : {}),
      (this.renderState = y),
      (this.parent = i),
      (this.props = s),
      (this.presenceContext = o),
      (this.depth = i ? i.depth + 1 : 0),
      (this.reducedMotionConfig = u),
      (this.skipAnimationsConfig = f),
      (this.options = m),
      (this.blockInitialAnimation = !!d),
      (this.isControllingVariants = Dl(s)),
      (this.isVariantNode = a1(s)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(i && i.current));
    const { willChange: v, ...b } = this.scrapeMotionValuesFromProps(
      s,
      {},
      this
    );
    for (const w in b) {
      const T = b[w];
      p[w] !== void 0 && ce(T) && T.set(p[w]);
    }
  }
  mount(i) {
    if (this.hasBeenMounted)
      for (const s in this.initialValues)
        this.values.get(s)?.jump(this.initialValues[s]),
          (this.latestValues[s] = this.initialValues[s]);
    (this.current = i),
      HO.set(i, this),
      this.projection && !this.projection.instance && this.projection.mount(i),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((s, o) => this.bindToMotionValue(o, s)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
        ? (this.shouldReduceMotion = !0)
        : (s1.current || YO(), (this.shouldReduceMotion = td.current)),
      (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
      this.parent?.addChild(this),
      this.update(this.props, this.presenceContext),
      (this.hasBeenMounted = !0);
  }
  unmount() {
    this.projection && this.projection.unmount(),
      bi(this.notifyUpdate),
      bi(this.render),
      this.valueSubscriptions.forEach((i) => i()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent?.removeChild(this);
    for (const i in this.events) this.events[i].clear();
    for (const i in this.features) {
      const s = this.features[i];
      s && (s.unmount(), (s.isMounted = !1));
    }
    this.current = null;
  }
  addChild(i) {
    this.children.add(i),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(i);
  }
  removeChild(i) {
    this.children.delete(i),
      this.enteringChildren && this.enteringChildren.delete(i);
  }
  bindToMotionValue(i, s) {
    if (
      (this.valueSubscriptions.has(i) && this.valueSubscriptions.get(i)(),
      s.accelerate && bO.has(i) && this.current instanceof HTMLElement)
    ) {
      const {
          factory: d,
          keyframes: h,
          times: m,
          ease: p,
          duration: y,
        } = s.accelerate,
        v = new Ux({
          element: this.current,
          name: i,
          keyframes: h,
          times: m,
          ease: p,
          duration: tn(y),
        }),
        b = d(v);
      this.valueSubscriptions.set(i, () => {
        b(), v.cancel();
      });
      return;
    }
    const o = Ia.has(i);
    o && this.onBindTransform && this.onBindTransform();
    const u = s.on("change", (d) => {
      (this.latestValues[i] = d),
        this.props.onUpdate && zt.preRender(this.notifyUpdate),
        o && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender();
    });
    let f;
    typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (f = window.MotionCheckAppearSync(this, i, s)),
      this.valueSubscriptions.set(i, () => {
        u(), f && f(), s.owner && s.stop();
      });
  }
  sortNodePosition(i) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== i.type
      ? 0
      : this.sortInstanceNodePosition(this.current, i.current);
  }
  updateFeatures() {
    let i = "animation";
    for (i in ul) {
      const s = ul[i];
      if (!s) continue;
      const { isEnabled: o, Feature: u } = s;
      if (
        (!this.features[i] &&
          u &&
          o(this.props) &&
          (this.features[i] = new u(this)),
        this.features[i])
      ) {
        const f = this.features[i];
        f.isMounted ? f.update() : (f.mount(), (f.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Wt();
  }
  getStaticValue(i) {
    return this.latestValues[i];
  }
  setStaticValue(i, s) {
    this.latestValues[i] = s;
  }
  update(i, s) {
    (i.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = i),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = s);
    for (let o = 0; o < yv.length; o++) {
      const u = yv[o];
      this.propEventSubscriptions[u] &&
        (this.propEventSubscriptions[u](),
        delete this.propEventSubscriptions[u]);
      const f = "on" + u,
        d = i[f];
      d && (this.propEventSubscriptions[u] = this.on(u, d));
    }
    (this.prevMotionValues = qO(
      this,
      this.scrapeMotionValuesFromProps(i, this.prevProps || {}, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(i) {
    return this.props.variants ? this.props.variants[i] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
      ? this.parent.getClosestVariantNode()
      : void 0;
  }
  addVariantChild(i) {
    const s = this.getClosestVariantNode();
    if (s)
      return (
        s.variantChildren && s.variantChildren.add(i),
        () => s.variantChildren.delete(i)
      );
  }
  addValue(i, s) {
    const o = this.values.get(i);
    s !== o &&
      (o && this.removeValue(i),
      this.bindToMotionValue(i, s),
      this.values.set(i, s),
      (this.latestValues[i] = s.get()));
  }
  removeValue(i) {
    this.values.delete(i);
    const s = this.valueSubscriptions.get(i);
    s && (s(), this.valueSubscriptions.delete(i)),
      delete this.latestValues[i],
      this.removeValueFromRenderState(i, this.renderState);
  }
  hasValue(i) {
    return this.values.has(i);
  }
  getValue(i, s) {
    if (this.props.values && this.props.values[i]) return this.props.values[i];
    let o = this.values.get(i);
    return (
      o === void 0 &&
        s !== void 0 &&
        ((o = Ya(s === null ? void 0 : s, { owner: this })),
        this.addValue(i, o)),
      o
    );
  }
  readValue(i, s) {
    let o =
      this.latestValues[i] !== void 0 || !this.current
        ? this.latestValues[i]
        : this.getBaseTargetFromProps(this.props, i) ??
          this.readValueFromInstance(this.current, i, this.options);
    return (
      o != null &&
        (typeof o == "string" && (ax(o) || rx(o))
          ? (o = parseFloat(o))
          : !BO(o) && en.test(s) && (o = Wx(i, s)),
        this.setBaseTarget(i, ce(o) ? o.get() : o)),
      ce(o) ? o.get() : o
    );
  }
  setBaseTarget(i, s) {
    this.baseTarget[i] = s;
  }
  getBaseTarget(i) {
    const { initial: s } = this.props;
    let o;
    if (typeof s == "string" || typeof s == "object") {
      const f = Yd(this.props, s, this.presenceContext?.custom);
      f && (o = f[i]);
    }
    if (s && o !== void 0) return o;
    const u = this.getBaseTargetFromProps(this.props, i);
    return u !== void 0 && !ce(u)
      ? u
      : this.initialValues[i] !== void 0 && o === void 0
      ? void 0
      : this.baseTarget[i];
  }
  on(i, s) {
    return this.events[i] || (this.events[i] = new Dd()), this.events[i].add(s);
  }
  notify(i, ...s) {
    this.events[i] && this.events[i].notify(...s);
  }
  scheduleRenderMicrotask() {
    Kd.render(this.render);
  }
}
class o1 extends XO {
  constructor() {
    super(...arguments), (this.KeyframeResolver = vO);
  }
  sortInstanceNodePosition(i, s) {
    return i.compareDocumentPosition(s) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(i, s) {
    const o = i.style;
    return o ? o[s] : void 0;
  }
  removeValueFromRenderState(i, { vars: s, style: o }) {
    delete s[i], delete o[i];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: i } = this.props;
    ce(i) &&
      (this.childSubscription = i.on("change", (s) => {
        this.current && (this.current.textContent = `${s}`);
      }));
  }
}
class Si {
  constructor(i) {
    (this.isMounted = !1), (this.node = i);
  }
  update() {}
}
function l1({ top: e, left: i, right: s, bottom: o }) {
  return { x: { min: i, max: s }, y: { min: e, max: o } };
}
function KO({ x: e, y: i }) {
  return { top: i.min, right: e.max, bottom: i.max, left: e.min };
}
function QO(e, i) {
  if (!i) return e;
  const s = i({ x: e.left, y: e.top }),
    o = i({ x: e.right, y: e.bottom });
  return { top: s.y, left: s.x, bottom: o.y, right: o.x };
}
function df(e) {
  return e === void 0 || e === 1;
}
function ed({ scale: e, scaleX: i, scaleY: s }) {
  return !df(e) || !df(i) || !df(s);
}
function Gi(e) {
  return (
    ed(e) ||
    u1(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function u1(e) {
  return gv(e.x) || gv(e.y);
}
function gv(e) {
  return e && e !== "0%";
}
function cl(e, i, s) {
  const o = e - s,
    u = i * o;
  return s + u;
}
function vv(e, i, s, o, u) {
  return u !== void 0 && (e = cl(e, u, o)), cl(e, s, o) + i;
}
function nd(e, i = 0, s = 1, o, u) {
  (e.min = vv(e.min, i, s, o, u)), (e.max = vv(e.max, i, s, o, u));
}
function c1(e, { x: i, y: s }) {
  nd(e.x, i.translate, i.scale, i.originPoint),
    nd(e.y, s.translate, s.scale, s.originPoint);
}
const bv = 0.999999999999,
  xv = 1.0000000000001;
function ZO(e, i, s, o = !1) {
  const u = s.length;
  if (!u) return;
  i.x = i.y = 1;
  let f, d;
  for (let h = 0; h < u; h++) {
    (f = s[h]), (d = f.projectionDelta);
    const { visualElement: m } = f.options;
    (m && m.props.style && m.props.style.display === "contents") ||
      (o &&
        f.options.layoutScroll &&
        f.scroll &&
        f !== f.root &&
        Ua(e, { x: -f.scroll.offset.x, y: -f.scroll.offset.y }),
      d && ((i.x *= d.x.scale), (i.y *= d.y.scale), c1(e, d)),
      o && Gi(f.latestValues) && Ua(e, f.latestValues));
  }
  i.x < xv && i.x > bv && (i.x = 1), i.y < xv && i.y > bv && (i.y = 1);
}
function ka(e, i) {
  (e.min = e.min + i), (e.max = e.max + i);
}
function Sv(e, i, s, o, u = 0.5) {
  const f = Ut(e.min, e.max, u);
  nd(e, i, s, f, o);
}
function wv(e, i) {
  return typeof e == "string" ? (parseFloat(e) / 100) * (i.max - i.min) : e;
}
function Ua(e, i) {
  Sv(e.x, wv(i.x, e.x), i.scaleX, i.scale, i.originX),
    Sv(e.y, wv(i.y, e.y), i.scaleY, i.scale, i.originY);
}
function f1(e, i) {
  return l1(QO(e.getBoundingClientRect(), i));
}
function IO(e, i, s) {
  const o = f1(e, s),
    { scroll: u } = i;
  return u && (ka(o.x, u.offset.x), ka(o.y, u.offset.y)), o;
}
const WO = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  JO = Za.length;
function $O(e, i, s) {
  let o = "",
    u = !0;
  for (let f = 0; f < JO; f++) {
    const d = Za[f],
      h = e[d];
    if (h === void 0) continue;
    let m = !0;
    if (typeof h == "number") m = h === (d.startsWith("scale") ? 1 : 0);
    else {
      const p = parseFloat(h);
      m = d.startsWith("scale") ? p === 1 : p === 0;
    }
    if (!m || s) {
      const p = $x(h, Xd[d]);
      if (!m) {
        u = !1;
        const y = WO[d] || d;
        o += `${y}(${p}) `;
      }
      s && (i[d] = p);
    }
  }
  return (o = o.trim()), s ? (o = s(i, u ? "" : o)) : u && (o = "none"), o;
}
function Jd(e, i, s) {
  const { style: o, vars: u, transformOrigin: f } = e;
  let d = !1,
    h = !1;
  for (const m in i) {
    const p = i[m];
    if (Ia.has(m)) {
      d = !0;
      continue;
    } else if (Sx(m)) {
      u[m] = p;
      continue;
    } else {
      const y = $x(p, Xd[m]);
      m.startsWith("origin") ? ((h = !0), (f[m] = y)) : (o[m] = y);
    }
  }
  if (
    (i.transform ||
      (d || s
        ? (o.transform = $O(i, e.transform, s))
        : o.transform && (o.transform = "none")),
    h)
  ) {
    const { originX: m = "50%", originY: p = "50%", originZ: y = 0 } = f;
    o.transformOrigin = `${m} ${p} ${y}`;
  }
}
function d1(e, { style: i, vars: s }, o, u) {
  const f = e.style;
  let d;
  for (d in i) f[d] = i[d];
  u?.applyProjectionStyles(f, o);
  for (d in s) f.setProperty(d, s[d]);
}
function Tv(e, i) {
  return i.max === i.min ? 0 : (e / (i.max - i.min)) * 100;
}
const Ws = {
    correct: (e, i) => {
      if (!i.target) return e;
      if (typeof e == "string")
        if (it.test(e)) e = parseFloat(e);
        else return e;
      const s = Tv(e, i.target.x),
        o = Tv(e, i.target.y);
      return `${s}% ${o}%`;
    },
  },
  tD = {
    correct: (e, { treeScale: i, projectionDelta: s }) => {
      const o = e,
        u = en.parse(e);
      if (u.length > 5) return o;
      const f = en.createTransformer(e),
        d = typeof u[0] != "number" ? 1 : 0,
        h = s.x.scale * i.x,
        m = s.y.scale * i.y;
      (u[0 + d] /= h), (u[1 + d] /= m);
      const p = Ut(h, m, 0.5);
      return (
        typeof u[2 + d] == "number" && (u[2 + d] /= p),
        typeof u[3 + d] == "number" && (u[3 + d] /= p),
        f(u)
      );
    },
  },
  id = {
    borderRadius: {
      ...Ws,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: Ws,
    borderTopRightRadius: Ws,
    borderBottomLeftRadius: Ws,
    borderBottomRightRadius: Ws,
    boxShadow: tD,
  };
function h1(e, { layout: i, layoutId: s }) {
  return (
    Ia.has(e) ||
    e.startsWith("origin") ||
    ((i || s !== void 0) && (!!id[e] || e === "opacity"))
  );
}
function $d(e, i, s) {
  const o = e.style,
    u = i?.style,
    f = {};
  if (!o) return f;
  for (const d in o)
    (ce(o[d]) ||
      (u && ce(u[d])) ||
      h1(d, e) ||
      s?.getValue(d)?.liveStyle !== void 0) &&
      (f[d] = o[d]);
  return f;
}
function eD(e) {
  return window.getComputedStyle(e);
}
class nD extends o1 {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = d1);
  }
  readValueFromInstance(i, s) {
    if (Ia.has(s)) return this.projection?.isProjecting ? Gf(s) : SM(i, s);
    {
      const o = eD(i),
        u = (Sx(s) ? o.getPropertyValue(s) : o[s]) || 0;
      return typeof u == "string" ? u.trim() : u;
    }
  }
  measureInstanceViewportBox(i, { transformPagePoint: s }) {
    return f1(i, s);
  }
  build(i, s, o) {
    Jd(i, s, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(i, s, o) {
    return $d(i, s, o);
  }
}
const iD = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  aD = { offset: "strokeDashoffset", array: "strokeDasharray" };
function sD(e, i, s = 1, o = 0, u = !0) {
  e.pathLength = 1;
  const f = u ? iD : aD;
  (e[f.offset] = `${-o}`), (e[f.array] = `${i} ${s}`);
}
const rD = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function m1(
  e,
  {
    attrX: i,
    attrY: s,
    attrScale: o,
    pathLength: u,
    pathSpacing: f = 1,
    pathOffset: d = 0,
    ...h
  },
  m,
  p,
  y
) {
  if ((Jd(e, h, p), m)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  (e.attrs = e.style), (e.style = {});
  const { attrs: v, style: b } = e;
  v.transform && ((b.transform = v.transform), delete v.transform),
    (b.transform || v.transformOrigin) &&
      ((b.transformOrigin = v.transformOrigin ?? "50% 50%"),
      delete v.transformOrigin),
    b.transform &&
      ((b.transformBox = y?.transformBox ?? "fill-box"), delete v.transformBox);
  for (const w of rD) v[w] !== void 0 && ((b[w] = v[w]), delete v[w]);
  i !== void 0 && (v.x = i),
    s !== void 0 && (v.y = s),
    o !== void 0 && (v.scale = o),
    u !== void 0 && sD(v, u, f, d, !1);
}
const p1 = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  y1 = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function oD(e, i, s, o) {
  d1(e, i, void 0, o);
  for (const u in i.attrs) e.setAttribute(p1.has(u) ? u : Fd(u), i.attrs[u]);
}
function g1(e, i, s) {
  const o = $d(e, i, s);
  for (const u in e)
    if (ce(e[u]) || ce(i[u])) {
      const f =
        Za.indexOf(u) !== -1
          ? "attr" + u.charAt(0).toUpperCase() + u.substring(1)
          : u;
      o[f] = e[u];
    }
  return o;
}
class lD extends o1 {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Wt);
  }
  getBaseTargetFromProps(i, s) {
    return i[s];
  }
  readValueFromInstance(i, s) {
    if (Ia.has(s)) {
      const o = Ix(s);
      return (o && o.default) || 0;
    }
    return (s = p1.has(s) ? s : Fd(s)), i.getAttribute(s);
  }
  scrapeMotionValuesFromProps(i, s, o) {
    return g1(i, s, o);
  }
  build(i, s, o) {
    m1(i, s, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(i, s, o, u) {
    oD(i, s, o, u);
  }
  mount(i) {
    (this.isSVGTag = y1(i.tagName)), super.mount(i);
  }
}
const uD = Wd.length;
function v1(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const s = e.parent ? v1(e.parent) || {} : {};
    return e.props.initial !== void 0 && (s.initial = e.props.initial), s;
  }
  const i = {};
  for (let s = 0; s < uD; s++) {
    const o = Wd[s],
      u = e.props[o];
    (cr(u) || u === !1) && (i[o] = u);
  }
  return i;
}
function b1(e, i) {
  if (!Array.isArray(i)) return !1;
  const s = i.length;
  if (s !== e.length) return !1;
  for (let o = 0; o < s; o++) if (i[o] !== e[o]) return !1;
  return !0;
}
const cD = [...Id].reverse(),
  fD = Id.length;
function dD(e) {
  return (i) =>
    Promise.all(i.map(({ animation: s, options: o }) => oO(e, s, o)));
}
function hD(e) {
  let i = dD(e),
    s = Ev(),
    o = !0,
    u = !1;
  const f = (p) => (y, v) => {
    const b = Ha(e, v, p === "exit" ? e.presenceContext?.custom : void 0);
    if (b) {
      const { transition: w, transitionEnd: T, ...C } = b;
      y = { ...y, ...C, ...T };
    }
    return y;
  };
  function d(p) {
    i = p(e);
  }
  function h(p) {
    const { props: y } = e,
      v = v1(e.parent) || {},
      b = [],
      w = new Set();
    let T = {},
      C = 1 / 0;
    for (let N = 0; N < fD; N++) {
      const z = cD[N],
        j = s[z],
        B = y[z] !== void 0 ? y[z] : v[z],
        U = cr(B),
        K = z === p ? j.isActive : null;
      K === !1 && (C = N);
      let Z = B === v[z] && B !== y[z] && U;
      if (
        (Z && (o || u) && e.manuallyAnimateOnMount && (Z = !1),
        (j.protectedKeys = { ...T }),
        (!j.isActive && K === null) ||
          (!B && !j.prevProp) ||
          Ol(B) ||
          typeof B == "boolean")
      )
        continue;
      if (z === "exit" && j.isActive && K !== !0) {
        j.prevResolvedValues && (T = { ...T, ...j.prevResolvedValues });
        continue;
      }
      const H = mD(j.prevProp, B);
      let tt = H || (z === p && j.isActive && !Z && U) || (N > C && U),
        ut = !1;
      const yt = Array.isArray(B) ? B : [B];
      let ht = yt.reduce(f(z), {});
      K === !1 && (ht = {});
      const { prevResolvedValues: wt = {} } = j,
        J = { ...wt, ...ht },
        ct = (F) => {
          (tt = !0),
            w.has(F) && ((ut = !0), w.delete(F)),
            (j.needsAnimating[F] = !0);
          const $ = e.getValue(F);
          $ && ($.liveStyle = !1);
        };
      for (const F in J) {
        const $ = ht[F],
          S = wt[F];
        if (T.hasOwnProperty(F)) continue;
        let G = !1;
        Zf($) && Zf(S) ? (G = !b1($, S)) : (G = $ !== S),
          G
            ? $ != null
              ? ct(F)
              : w.add(F)
            : $ !== void 0 && w.has(F)
            ? ct(F)
            : (j.protectedKeys[F] = !0);
      }
      (j.prevProp = B),
        (j.prevResolvedValues = ht),
        j.isActive && (T = { ...T, ...ht }),
        (o || u) && e.blockInitialAnimation && (tt = !1);
      const _ = Z && H;
      tt &&
        (!_ || ut) &&
        b.push(
          ...yt.map((F) => {
            const $ = { type: z };
            if (
              typeof F == "string" &&
              (o || u) &&
              !_ &&
              e.manuallyAnimateOnMount &&
              e.parent
            ) {
              const { parent: S } = e,
                G = Ha(S, F);
              if (S.enteringChildren && G) {
                const { delayChildren: W } = G.transition || {};
                $.delay = Hx(S.enteringChildren, e, W);
              }
            }
            return { animation: F, options: $ };
          })
        );
    }
    if (w.size) {
      const N = {};
      if (typeof y.initial != "boolean") {
        const z = Ha(e, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        z && z.transition && (N.transition = z.transition);
      }
      w.forEach((z) => {
        const j = e.getBaseTarget(z),
          B = e.getValue(z);
        B && (B.liveStyle = !0), (N[z] = j ?? null);
      }),
        b.push({ animation: N });
    }
    let M = !!b.length;
    return (
      o &&
        (y.initial === !1 || y.initial === y.animate) &&
        !e.manuallyAnimateOnMount &&
        (M = !1),
      (o = !1),
      (u = !1),
      M ? i(b) : Promise.resolve()
    );
  }
  function m(p, y) {
    if (s[p].isActive === y) return Promise.resolve();
    e.variantChildren?.forEach((b) => b.animationState?.setActive(p, y)),
      (s[p].isActive = y);
    const v = h(p);
    for (const b in s) s[b].protectedKeys = {};
    return v;
  }
  return {
    animateChanges: h,
    setActive: m,
    setAnimateFunction: d,
    getState: () => s,
    reset: () => {
      (s = Ev()), (u = !0);
    },
  };
}
function mD(e, i) {
  return typeof i == "string" ? i !== e : Array.isArray(i) ? !b1(i, e) : !1;
}
function qi(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Ev() {
  return {
    animate: qi(!0),
    whileInView: qi(),
    whileHover: qi(),
    whileTap: qi(),
    whileDrag: qi(),
    whileFocus: qi(),
    exit: qi(),
  };
}
function Av(e, i) {
  (e.min = i.min), (e.max = i.max);
}
function We(e, i) {
  Av(e.x, i.x), Av(e.y, i.y);
}
function Rv(e, i) {
  (e.translate = i.translate),
    (e.scale = i.scale),
    (e.originPoint = i.originPoint),
    (e.origin = i.origin);
}
const x1 = 1e-4,
  pD = 1 - x1,
  yD = 1 + x1,
  S1 = 0.01,
  gD = 0 - S1,
  vD = 0 + S1;
function pe(e) {
  return e.max - e.min;
}
function bD(e, i, s) {
  return Math.abs(e - i) <= s;
}
function Cv(e, i, s, o = 0.5) {
  (e.origin = o),
    (e.originPoint = Ut(i.min, i.max, e.origin)),
    (e.scale = pe(s) / pe(i)),
    (e.translate = Ut(s.min, s.max, e.origin) - e.originPoint),
    ((e.scale >= pD && e.scale <= yD) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= gD && e.translate <= vD) || isNaN(e.translate)) &&
      (e.translate = 0);
}
function nr(e, i, s, o) {
  Cv(e.x, i.x, s.x, o ? o.originX : void 0),
    Cv(e.y, i.y, s.y, o ? o.originY : void 0);
}
function Mv(e, i, s) {
  (e.min = s.min + i.min), (e.max = e.min + pe(i));
}
function xD(e, i, s) {
  Mv(e.x, i.x, s.x), Mv(e.y, i.y, s.y);
}
function Ov(e, i, s) {
  (e.min = i.min - s.min), (e.max = e.min + pe(i));
}
function fl(e, i, s) {
  Ov(e.x, i.x, s.x), Ov(e.y, i.y, s.y);
}
function Dv(e, i, s, o, u) {
  return (
    (e -= i), (e = cl(e, 1 / s, o)), u !== void 0 && (e = cl(e, 1 / u, o)), e
  );
}
function SD(e, i = 0, s = 1, o = 0.5, u, f = e, d = e) {
  if (
    (yn.test(i) &&
      ((i = parseFloat(i)), (i = Ut(d.min, d.max, i / 100) - d.min)),
    typeof i != "number")
  )
    return;
  let h = Ut(f.min, f.max, o);
  e === f && (h -= i),
    (e.min = Dv(e.min, i, s, h, u)),
    (e.max = Dv(e.max, i, s, h, u));
}
function Nv(e, i, [s, o, u], f, d) {
  SD(e, i[s], i[o], i[u], i.scale, f, d);
}
const wD = ["x", "scaleX", "originX"],
  TD = ["y", "scaleY", "originY"];
function jv(e, i, s, o) {
  Nv(e.x, i, wD, s ? s.x : void 0, o ? o.x : void 0),
    Nv(e.y, i, TD, s ? s.y : void 0, o ? o.y : void 0);
}
function _v(e) {
  return e.translate === 0 && e.scale === 1;
}
function w1(e) {
  return _v(e.x) && _v(e.y);
}
function Vv(e, i) {
  return e.min === i.min && e.max === i.max;
}
function ED(e, i) {
  return Vv(e.x, i.x) && Vv(e.y, i.y);
}
function zv(e, i) {
  return (
    Math.round(e.min) === Math.round(i.min) &&
    Math.round(e.max) === Math.round(i.max)
  );
}
function T1(e, i) {
  return zv(e.x, i.x) && zv(e.y, i.y);
}
function Lv(e) {
  return pe(e.x) / pe(e.y);
}
function Pv(e, i) {
  return (
    e.translate === i.translate &&
    e.scale === i.scale &&
    e.originPoint === i.originPoint
  );
}
function hn(e) {
  return [e("x"), e("y")];
}
function AD(e, i, s) {
  let o = "";
  const u = e.x.translate / i.x,
    f = e.y.translate / i.y,
    d = s?.z || 0;
  if (
    ((u || f || d) && (o = `translate3d(${u}px, ${f}px, ${d}px) `),
    (i.x !== 1 || i.y !== 1) && (o += `scale(${1 / i.x}, ${1 / i.y}) `),
    s)
  ) {
    const {
      transformPerspective: p,
      rotate: y,
      rotateX: v,
      rotateY: b,
      skewX: w,
      skewY: T,
    } = s;
    p && (o = `perspective(${p}px) ${o}`),
      y && (o += `rotate(${y}deg) `),
      v && (o += `rotateX(${v}deg) `),
      b && (o += `rotateY(${b}deg) `),
      w && (o += `skewX(${w}deg) `),
      T && (o += `skewY(${T}deg) `);
  }
  const h = e.x.scale * i.x,
    m = e.y.scale * i.y;
  return (h !== 1 || m !== 1) && (o += `scale(${h}, ${m})`), o || "none";
}
const E1 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  RD = E1.length,
  kv = (e) => (typeof e == "string" ? parseFloat(e) : e),
  Uv = (e) => typeof e == "number" || it.test(e);
function CD(e, i, s, o, u, f) {
  u
    ? ((e.opacity = Ut(0, s.opacity ?? 1, MD(o))),
      (e.opacityExit = Ut(i.opacity ?? 1, 0, OD(o))))
    : f && (e.opacity = Ut(i.opacity ?? 1, s.opacity ?? 1, o));
  for (let d = 0; d < RD; d++) {
    const h = `border${E1[d]}Radius`;
    let m = Bv(i, h),
      p = Bv(s, h);
    if (m === void 0 && p === void 0) continue;
    m || (m = 0),
      p || (p = 0),
      m === 0 || p === 0 || Uv(m) === Uv(p)
        ? ((e[h] = Math.max(Ut(kv(m), kv(p), o), 0)),
          (yn.test(p) || yn.test(m)) && (e[h] += "%"))
        : (e[h] = p);
  }
  (i.rotate || s.rotate) && (e.rotate = Ut(i.rotate || 0, s.rotate || 0, o));
}
function Bv(e, i) {
  return e[i] !== void 0 ? e[i] : e.borderRadius;
}
const MD = A1(0, 0.5, px),
  OD = A1(0.5, 0.95, Xe);
function A1(e, i, s) {
  return (o) => (o < e ? 0 : o > i ? 1 : s(or(e, i, o)));
}
function DD(e, i, s) {
  const o = ce(e) ? e : Ya(e);
  return o.start(Gd("", o, i, s)), o.animation;
}
function fr(e, i, s, o = { passive: !0 }) {
  return e.addEventListener(i, s, o), () => e.removeEventListener(i, s);
}
const ND = (e, i) => e.depth - i.depth;
class jD {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(i) {
    Md(this.children, i), (this.isDirty = !0);
  }
  remove(i) {
    sl(this.children, i), (this.isDirty = !0);
  }
  forEach(i) {
    this.isDirty && this.children.sort(ND),
      (this.isDirty = !1),
      this.children.forEach(i);
  }
}
function _D(e, i) {
  const s = me.now(),
    o = ({ timestamp: u }) => {
      const f = u - s;
      f >= i && (bi(o), e(f - i));
    };
  return zt.setup(o, !0), () => bi(o);
}
function Wo(e) {
  return ce(e) ? e.get() : e;
}
class VD {
  constructor() {
    this.members = [];
  }
  add(i) {
    Md(this.members, i);
    for (let s = this.members.length - 1; s >= 0; s--) {
      const o = this.members[s];
      if (o === i || o === this.lead || o === this.prevLead) continue;
      const u = o.instance;
      (!u || u.isConnected === !1) &&
        !o.snapshot &&
        (sl(this.members, o), o.unmount());
    }
    i.scheduleRender();
  }
  remove(i) {
    if (
      (sl(this.members, i),
      i === this.prevLead && (this.prevLead = void 0),
      i === this.lead)
    ) {
      const s = this.members[this.members.length - 1];
      s && this.promote(s);
    }
  }
  relegate(i) {
    for (let s = this.members.indexOf(i) - 1; s >= 0; s--) {
      const o = this.members[s];
      if (o.isPresent !== !1 && o.instance?.isConnected !== !1)
        return this.promote(o), !0;
    }
    return !1;
  }
  promote(i, s) {
    const o = this.lead;
    if (i !== o && ((this.prevLead = o), (this.lead = i), i.show(), o)) {
      o.updateSnapshot(), i.scheduleRender();
      const { layoutDependency: u } = o.options,
        { layoutDependency: f } = i.options;
      (u === void 0 || u !== f) &&
        ((i.resumeFrom = o),
        s && (o.preserveOpacity = !0),
        o.snapshot &&
          ((i.snapshot = o.snapshot),
          (i.snapshot.latestValues = o.animationValues || o.latestValues)),
        i.root?.isUpdating && (i.isLayoutDirty = !0)),
        i.options.crossfade === !1 && o.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((i) => {
      i.options.onExitComplete?.(), i.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((i) => i.instance && i.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const Jo = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  hf = ["", "X", "Y", "Z"],
  zD = 1e3;
let LD = 0;
function mf(e, i, s, o) {
  const { latestValues: u } = i;
  u[e] && ((s[e] = u[e]), i.setStaticValue(e, 0), o && (o[e] = 0));
}
function R1(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  const { visualElement: i } = e.options;
  if (!i) return;
  const s = Xx(i);
  if (window.MotionHasOptimisedAnimation(s, "transform")) {
    const { layout: u, layoutId: f } = e.options;
    window.MotionCancelOptimisedAnimation(s, "transform", zt, !(u || f));
  }
  const { parent: o } = e;
  o && !o.hasCheckedOptimisedAppear && R1(o);
}
function C1({
  attachResizeListener: e,
  defaultParent: i,
  measureScroll: s,
  checkIsScrollRoot: o,
  resetTransform: u,
}) {
  return class {
    constructor(d = {}, h = i?.()) {
      (this.id = LD++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            this.nodes.forEach(UD),
            this.nodes.forEach(GD),
            this.nodes.forEach(YD),
            this.nodes.forEach(BD);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = d),
        (this.root = h ? h.root || h : this),
        (this.path = h ? [...h.path, h] : []),
        (this.parent = h),
        (this.depth = h ? h.depth + 1 : 0);
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new jD());
    }
    addEventListener(d, h) {
      return (
        this.eventHandlers.has(d) || this.eventHandlers.set(d, new Dd()),
        this.eventHandlers.get(d).add(h)
      );
    }
    notifyListeners(d, ...h) {
      const m = this.eventHandlers.get(d);
      m && m.notify(...h);
    }
    hasListeners(d) {
      return this.eventHandlers.has(d);
    }
    mount(d) {
      if (this.instance) return;
      (this.isSVG = Zd(d) && !kO(d)), (this.instance = d);
      const { layoutId: h, layout: m, visualElement: p } = this.options;
      if (
        (p && !p.current && p.mount(d),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (m || h) && (this.isLayoutDirty = !0),
        e)
      ) {
        let y,
          v = 0;
        const b = () => (this.root.updateBlockedByResize = !1);
        zt.read(() => {
          v = window.innerWidth;
        }),
          e(d, () => {
            const w = window.innerWidth;
            w !== v &&
              ((v = w),
              (this.root.updateBlockedByResize = !0),
              y && y(),
              (y = _D(b, 250)),
              Jo.hasAnimatedSinceResize &&
                ((Jo.hasAnimatedSinceResize = !1), this.nodes.forEach(Gv)));
          });
      }
      h && this.root.registerSharedNode(h, this),
        this.options.animate !== !1 &&
          p &&
          (h || m) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: y,
              hasLayoutChanged: v,
              hasRelativeLayoutChanged: b,
              layout: w,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              const T =
                  this.options.transition || p.getDefaultTransition() || ZD,
                { onLayoutAnimationStart: C, onLayoutAnimationComplete: M } =
                  p.getProps(),
                N = !this.targetLayout || !T1(this.targetLayout, w),
                z = !v && b;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                z ||
                (v && (N || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const j = { ...qd(T, "layout"), onPlay: C, onComplete: M };
                (p.shouldReduceMotion || this.options.layoutRoot) &&
                  ((j.delay = 0), (j.type = !1)),
                  this.startAnimation(j),
                  this.setAnimationOrigin(y, z);
              } else
                v || Gv(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = w;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const d = this.getStack();
      d && d.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        bi(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(FD),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: d } = this.options;
      return d && d.getProps().transformTemplate;
    }
    willUpdate(d = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          R1(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const v = this.path[y];
        (v.shouldResetTransform = !0),
          v.updateScroll("snapshot"),
          v.options.layoutRoot && v.willUpdate(!1);
      }
      const { layoutId: h, layout: m } = this.options;
      if (h === void 0 && !m) return;
      const p = this.getTransformTemplate();
      (this.prevTransformTemplateValue = p ? p(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        d && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Hv);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(qv);
        return;
      }
      (this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(qD),
            this.nodes.forEach(PD),
            this.nodes.forEach(kD))
          : this.nodes.forEach(qv),
        this.clearAllSnapshots();
      const h = me.now();
      (re.delta = gn(0, 1e3 / 60, h - re.timestamp)),
        (re.timestamp = h),
        (re.isProcessing = !0),
        sf.update.process(re),
        sf.preRender.process(re),
        sf.render.process(re),
        (re.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), Kd.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(HD), this.sharedNodes.forEach(XD);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        zt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      zt.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !pe(this.snapshot.measuredBox.x) &&
          !pe(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++) this.path[m].updateScroll();
      const d = this.layout;
      (this.layout = this.measure(!1)),
        this.layoutVersion++,
        (this.layoutCorrected = Wt()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: h } = this.options;
      h &&
        h.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          d ? d.layoutBox : void 0
        );
    }
    updateScroll(d = "measure") {
      let h = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === d &&
          (h = !1),
        h && this.instance)
      ) {
        const m = o(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: d,
          isRoot: m,
          offset: s(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : m,
        };
      }
    }
    resetTransform() {
      if (!u) return;
      const d =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        h = this.projectionDelta && !w1(this.projectionDelta),
        m = this.getTransformTemplate(),
        p = m ? m(this.latestValues, "") : void 0,
        y = p !== this.prevTransformTemplateValue;
      d &&
        this.instance &&
        (h || Gi(this.latestValues) || y) &&
        (u(this.instance, p),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(d = !0) {
      const h = this.measurePageBox();
      let m = this.removeElementScroll(h);
      return (
        d && (m = this.removeTransform(m)),
        ID(m),
        {
          animationId: this.root.animationId,
          measuredBox: h,
          layoutBox: m,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: d } = this.options;
      if (!d) return Wt();
      const h = d.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(WD))) {
        const { scroll: p } = this.root;
        p && (ka(h.x, p.offset.x), ka(h.y, p.offset.y));
      }
      return h;
    }
    removeElementScroll(d) {
      const h = Wt();
      if ((We(h, d), this.scroll?.wasRoot)) return h;
      for (let m = 0; m < this.path.length; m++) {
        const p = this.path[m],
          { scroll: y, options: v } = p;
        p !== this.root &&
          y &&
          v.layoutScroll &&
          (y.wasRoot && We(h, d), ka(h.x, y.offset.x), ka(h.y, y.offset.y));
      }
      return h;
    }
    applyTransform(d, h = !1) {
      const m = Wt();
      We(m, d);
      for (let p = 0; p < this.path.length; p++) {
        const y = this.path[p];
        !h &&
          y.options.layoutScroll &&
          y.scroll &&
          y !== y.root &&
          Ua(m, { x: -y.scroll.offset.x, y: -y.scroll.offset.y }),
          Gi(y.latestValues) && Ua(m, y.latestValues);
      }
      return Gi(this.latestValues) && Ua(m, this.latestValues), m;
    }
    removeTransform(d) {
      const h = Wt();
      We(h, d);
      for (let m = 0; m < this.path.length; m++) {
        const p = this.path[m];
        if (!p.instance || !Gi(p.latestValues)) continue;
        ed(p.latestValues) && p.updateSnapshot();
        const y = Wt(),
          v = p.measurePageBox();
        We(y, v),
          jv(h, p.latestValues, p.snapshot ? p.snapshot.layoutBox : void 0, y);
      }
      return Gi(this.latestValues) && jv(h, this.latestValues), h;
    }
    setTargetDelta(d) {
      (this.targetDelta = d),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(d) {
      this.options = {
        ...this.options,
        ...d,
        crossfade: d.crossfade !== void 0 ? d.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== re.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(d = !1) {
      const h = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = h.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== h;
      if (
        !(
          d ||
          (m && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: y, layoutId: v } = this.options;
      if (!this.layout || !(y || v)) return;
      this.resolvedRelativeTargetAt = re.timestamp;
      const b = this.getClosestProjectingParent();
      b &&
        this.linkedParentVersion !== b.layoutVersion &&
        !b.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (b && b.layout
            ? this.createRelativeTarget(
                b,
                this.layout.layoutBox,
                b.layout.layoutBox
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = Wt()), (this.targetWithTransforms = Wt())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              xD(this.target, this.relativeTarget, this.relativeParent.target))
            : this.targetDelta
            ? (this.resumingFrom
                ? (this.target = this.applyTransform(this.layout.layoutBox))
                : We(this.target, this.layout.layoutBox),
              c1(this.target, this.targetDelta))
            : We(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            b &&
            !!b.resumingFrom == !!this.resumingFrom &&
            !b.options.layoutScroll &&
            b.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(b, this.target, b.target)
              : (this.relativeParent = this.relativeTarget = void 0)));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          ed(this.parent.latestValues) ||
          u1(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(d, h, m) {
      (this.relativeParent = d),
        (this.linkedParentVersion = d.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = Wt()),
        (this.relativeTargetOrigin = Wt()),
        fl(this.relativeTargetOrigin, h, m),
        We(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const d = this.getLead(),
        h = !!this.resumingFrom || this !== d;
      let m = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (m = !1),
        h &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (m = !1),
        this.resolvedRelativeTargetAt === re.timestamp && (m = !1),
        m)
      )
        return;
      const { layout: p, layoutId: y } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(p || y))
      )
        return;
      We(this.layoutCorrected, this.layout.layoutBox);
      const v = this.treeScale.x,
        b = this.treeScale.y;
      ZO(this.layoutCorrected, this.treeScale, this.path, h),
        d.layout &&
          !d.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((d.target = d.layout.layoutBox), (d.targetWithTransforms = Wt()));
      const { target: w } = d;
      if (!w) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Rv(this.prevProjectionDelta.x, this.projectionDelta.x),
          Rv(this.prevProjectionDelta.y, this.projectionDelta.y)),
        nr(this.projectionDelta, this.layoutCorrected, w, this.latestValues),
        (this.treeScale.x !== v ||
          this.treeScale.y !== b ||
          !Pv(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Pv(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", w));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(d = !0) {
      if ((this.options.visualElement?.scheduleRender(), d)) {
        const h = this.getStack();
        h && h.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = Pa()),
        (this.projectionDelta = Pa()),
        (this.projectionDeltaWithTransform = Pa());
    }
    setAnimationOrigin(d, h = !1) {
      const m = this.snapshot,
        p = m ? m.latestValues : {},
        y = { ...this.latestValues },
        v = Pa();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !h);
      const b = Wt(),
        w = m ? m.source : void 0,
        T = this.layout ? this.layout.source : void 0,
        C = w !== T,
        M = this.getStack(),
        N = !M || M.members.length <= 1,
        z = !!(C && !N && this.options.crossfade === !0 && !this.path.some(QD));
      this.animationProgress = 0;
      let j;
      (this.mixTargetDelta = (B) => {
        const U = B / 1e3;
        Yv(v.x, d.x, U),
          Yv(v.y, d.y, U),
          this.setTargetDelta(v),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (fl(b, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            KD(this.relativeTarget, this.relativeTargetOrigin, b, U),
            j && ED(this.relativeTarget, j) && (this.isProjectionDirty = !1),
            j || (j = Wt()),
            We(j, this.relativeTarget)),
          C &&
            ((this.animationValues = y), CD(y, p, this.latestValues, U, z, N)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = U);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(d) {
      this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation &&
          (bi(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = zt.update(() => {
          (Jo.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = Ya(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = DD(this.motionValue, [0, 1e3], {
              ...d,
              velocity: 0,
              isSync: !0,
              onUpdate: (h) => {
                this.mixTargetDelta(h), d.onUpdate && d.onUpdate(h);
              },
              onStop: () => {},
              onComplete: () => {
                d.onComplete && d.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const d = this.getStack();
      d && d.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(zD),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const d = this.getLead();
      let {
        targetWithTransforms: h,
        target: m,
        layout: p,
        latestValues: y,
      } = d;
      if (!(!h || !m || !p)) {
        if (
          this !== d &&
          this.layout &&
          p &&
          M1(this.options.animationType, this.layout.layoutBox, p.layoutBox)
        ) {
          m = this.target || Wt();
          const v = pe(this.layout.layoutBox.x);
          (m.x.min = d.target.x.min), (m.x.max = m.x.min + v);
          const b = pe(this.layout.layoutBox.y);
          (m.y.min = d.target.y.min), (m.y.max = m.y.min + b);
        }
        We(h, m),
          Ua(h, y),
          nr(this.projectionDeltaWithTransform, this.layoutCorrected, h, y);
      }
    }
    registerSharedNode(d, h) {
      this.sharedNodes.has(d) || this.sharedNodes.set(d, new VD()),
        this.sharedNodes.get(d).add(h);
      const p = h.options.initialPromotionConfig;
      h.promote({
        transition: p ? p.transition : void 0,
        preserveFollowOpacity:
          p && p.shouldPreserveFollowOpacity
            ? p.shouldPreserveFollowOpacity(h)
            : void 0,
      });
    }
    isLead() {
      const d = this.getStack();
      return d ? d.lead === this : !0;
    }
    getLead() {
      const { layoutId: d } = this.options;
      return d ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: d } = this.options;
      return d ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: d } = this.options;
      if (d) return this.root.sharedNodes.get(d);
    }
    promote({ needsReset: d, transition: h, preserveFollowOpacity: m } = {}) {
      const p = this.getStack();
      p && p.promote(this, m),
        d && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        h && this.setOptions({ transition: h });
    }
    relegate() {
      const d = this.getStack();
      return d ? d.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: d } = this.options;
      if (!d) return;
      let h = !1;
      const { latestValues: m } = d;
      if (
        ((m.z ||
          m.rotate ||
          m.rotateX ||
          m.rotateY ||
          m.rotateZ ||
          m.skewX ||
          m.skewY) &&
          (h = !0),
        !h)
      )
        return;
      const p = {};
      m.z && mf("z", d, p, this.animationValues);
      for (let y = 0; y < hf.length; y++)
        mf(`rotate${hf[y]}`, d, p, this.animationValues),
          mf(`skew${hf[y]}`, d, p, this.animationValues);
      d.render();
      for (const y in p)
        d.setStaticValue(y, p[y]),
          this.animationValues && (this.animationValues[y] = p[y]);
      d.scheduleRender();
    }
    applyProjectionStyles(d, h) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        d.visibility = "hidden";
        return;
      }
      const m = this.getTransformTemplate();
      if (this.needsReset) {
        (this.needsReset = !1),
          (d.visibility = ""),
          (d.opacity = ""),
          (d.pointerEvents = Wo(h?.pointerEvents) || ""),
          (d.transform = m ? m(this.latestValues, "") : "none");
        return;
      }
      const p = this.getLead();
      if (!this.projectionDelta || !this.layout || !p.target) {
        this.options.layoutId &&
          ((d.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (d.pointerEvents = Wo(h?.pointerEvents) || "")),
          this.hasProjected &&
            !Gi(this.latestValues) &&
            ((d.transform = m ? m({}, "") : "none"), (this.hasProjected = !1));
        return;
      }
      d.visibility = "";
      const y = p.animationValues || p.latestValues;
      this.applyTransformsToTarget();
      let v = AD(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (v = m(y, v)), (d.transform = v);
      const { x: b, y: w } = this.projectionDelta;
      (d.transformOrigin = `${b.origin * 100}% ${w.origin * 100}% 0`),
        p.animationValues
          ? (d.opacity =
              p === this
                ? y.opacity ?? this.latestValues.opacity ?? 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : y.opacityExit)
          : (d.opacity =
              p === this
                ? y.opacity !== void 0
                  ? y.opacity
                  : ""
                : y.opacityExit !== void 0
                ? y.opacityExit
                : 0);
      for (const T in id) {
        if (y[T] === void 0) continue;
        const { correct: C, applyTo: M, isCSSVariable: N } = id[T],
          z = v === "none" ? y[T] : C(y[T], p);
        if (M) {
          const j = M.length;
          for (let B = 0; B < j; B++) d[M[B]] = z;
        } else
          N ? (this.options.visualElement.renderState.vars[T] = z) : (d[T] = z);
      }
      this.options.layoutId &&
        (d.pointerEvents = p === this ? Wo(h?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((d) => d.currentAnimation?.stop()),
        this.root.nodes.forEach(Hv),
        this.root.sharedNodes.clear();
    }
  };
}
function PD(e) {
  e.updateLayout();
}
function kD(e) {
  const i = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && i && e.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: o } = e.layout,
      { animationType: u } = e.options,
      f = i.source !== e.layout.source;
    u === "size"
      ? hn((y) => {
          const v = f ? i.measuredBox[y] : i.layoutBox[y],
            b = pe(v);
          (v.min = s[y].min), (v.max = v.min + b);
        })
      : M1(u, i.layoutBox, s) &&
        hn((y) => {
          const v = f ? i.measuredBox[y] : i.layoutBox[y],
            b = pe(s[y]);
          (v.max = v.min + b),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[y].max = e.relativeTarget[y].min + b));
        });
    const d = Pa();
    nr(d, s, i.layoutBox);
    const h = Pa();
    f ? nr(h, e.applyTransform(o, !0), i.measuredBox) : nr(h, s, i.layoutBox);
    const m = !w1(d);
    let p = !1;
    if (!e.resumeFrom) {
      const y = e.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: v, layout: b } = y;
        if (v && b) {
          const w = Wt();
          fl(w, i.layoutBox, v.layoutBox);
          const T = Wt();
          fl(T, s, b.layoutBox),
            T1(w, T) || (p = !0),
            y.options.layoutRoot &&
              ((e.relativeTarget = T),
              (e.relativeTargetOrigin = w),
              (e.relativeParent = y));
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: s,
      snapshot: i,
      delta: h,
      layoutDelta: d,
      hasLayoutChanged: m,
      hasRelativeLayoutChanged: p,
    });
  } else if (e.isLead()) {
    const { onExitComplete: s } = e.options;
    s && s();
  }
  e.options.transition = void 0;
}
function UD(e) {
  e.parent &&
    (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty ||
      (e.isSharedProjectionDirty = !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function BD(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function HD(e) {
  e.clearSnapshot();
}
function Hv(e) {
  e.clearMeasurements();
}
function qv(e) {
  e.isLayoutDirty = !1;
}
function qD(e) {
  const { visualElement: i } = e.options;
  i && i.getProps().onBeforeLayoutMeasure && i.notify("BeforeLayoutMeasure"),
    e.resetTransform();
}
function Gv(e) {
  e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0);
}
function GD(e) {
  e.resolveTargetDelta();
}
function YD(e) {
  e.calcProjection();
}
function FD(e) {
  e.resetSkewAndRotation();
}
function XD(e) {
  e.removeLeadSnapshot();
}
function Yv(e, i, s) {
  (e.translate = Ut(i.translate, 0, s)),
    (e.scale = Ut(i.scale, 1, s)),
    (e.origin = i.origin),
    (e.originPoint = i.originPoint);
}
function Fv(e, i, s, o) {
  (e.min = Ut(i.min, s.min, o)), (e.max = Ut(i.max, s.max, o));
}
function KD(e, i, s, o) {
  Fv(e.x, i.x, s.x, o), Fv(e.y, i.y, s.y, o);
}
function QD(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const ZD = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Xv = (e) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  Kv = Xv("applewebkit/") && !Xv("chrome/") ? Math.round : Xe;
function Qv(e) {
  (e.min = Kv(e.min)), (e.max = Kv(e.max));
}
function ID(e) {
  Qv(e.x), Qv(e.y);
}
function M1(e, i, s) {
  return (
    e === "position" || (e === "preserve-aspect" && !bD(Lv(i), Lv(s), 0.2))
  );
}
function WD(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
const JD = C1({
    attachResizeListener: (e, i) => fr(e, "resize", i),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  pf = { current: void 0 },
  O1 = C1({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!pf.current) {
        const e = new JD({});
        e.mount(window), e.setOptions({ layoutScroll: !0 }), (pf.current = e);
      }
      return pf.current;
    },
    resetTransform: (e, i) => {
      e.style.transform = i !== void 0 ? i : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  }),
  D1 = E.createContext({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: "never",
  });
function $D(e = !0) {
  const i = E.useContext(Cd);
  if (i === null) return [!0, null];
  const { isPresent: s, onExitComplete: o, register: u } = i,
    f = E.useId();
  E.useEffect(() => {
    if (e) return u(f);
  }, [e]);
  const d = E.useCallback(() => e && o && o(f), [f, o, e]);
  return !s && o ? [!1, d] : [!0];
}
const N1 = E.createContext({ strict: !1 }),
  Zv = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let Iv = !1;
function tN() {
  if (Iv) return;
  const e = {};
  for (const i in Zv) e[i] = { isEnabled: (s) => Zv[i].some((o) => !!s[o]) };
  r1(e), (Iv = !0);
}
function j1() {
  return tN(), FO();
}
function eN(e) {
  const i = j1();
  for (const s in e) i[s] = { ...i[s], ...e[s] };
  r1(i);
}
const nN = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport",
]);
function dl(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    nN.has(e)
  );
}
let _1 = (e) => !dl(e);
function iN(e) {
  typeof e == "function" && (_1 = (i) => (i.startsWith("on") ? !dl(i) : e(i)));
}
try {
  iN(require("@emotion/is-prop-valid").default);
} catch {}
function aN(e, i, s) {
  const o = {};
  for (const u in e)
    (u === "values" && typeof e.values == "object") ||
      ((_1(u) ||
        (s === !0 && dl(u)) ||
        (!i && !dl(u)) ||
        (e.draggable && u.startsWith("onDrag"))) &&
        (o[u] = e[u]));
  return o;
}
const Nl = E.createContext({});
function sN(e, i) {
  if (Dl(e)) {
    const { initial: s, animate: o } = e;
    return {
      initial: s === !1 || cr(s) ? s : void 0,
      animate: cr(o) ? o : void 0,
    };
  }
  return e.inherit !== !1 ? i : {};
}
function rN(e) {
  const { initial: i, animate: s } = sN(e, E.useContext(Nl));
  return E.useMemo(() => ({ initial: i, animate: s }), [Wv(i), Wv(s)]);
}
function Wv(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const th = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function V1(e, i, s) {
  for (const o in i) !ce(i[o]) && !h1(o, s) && (e[o] = i[o]);
}
function oN({ transformTemplate: e }, i) {
  return E.useMemo(() => {
    const s = th();
    return Jd(s, i, e), Object.assign({}, s.vars, s.style);
  }, [i]);
}
function lN(e, i) {
  const s = e.style || {},
    o = {};
  return V1(o, s, e), Object.assign(o, oN(e, i)), o;
}
function uN(e, i) {
  const s = {},
    o = lN(e, i);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((s.draggable = !1),
      (o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none"),
      (o.touchAction =
        e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (s.tabIndex = 0),
    (s.style = o),
    s
  );
}
const z1 = () => ({ ...th(), attrs: {} });
function cN(e, i, s, o) {
  const u = E.useMemo(() => {
    const f = z1();
    return (
      m1(f, i, y1(o), e.transformTemplate, e.style),
      { ...f.attrs, style: { ...f.style } }
    );
  }, [i]);
  if (e.style) {
    const f = {};
    V1(f, e.style, e), (u.style = { ...f, ...u.style });
  }
  return u;
}
const fN = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function eh(e) {
  return typeof e != "string" || e.includes("-")
    ? !1
    : !!(fN.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function dN(e, i, s, { latestValues: o }, u, f = !1, d) {
  const m = (d ?? eh(e) ? cN : uN)(i, o, u, e),
    p = aN(i, typeof e == "string", f),
    y = e !== E.Fragment ? { ...p, ...m, ref: s } : {},
    { children: v } = i,
    b = E.useMemo(() => (ce(v) ? v.get() : v), [v]);
  return E.createElement(e, { ...y, children: b });
}
function hN({ scrapeMotionValuesFromProps: e, createRenderState: i }, s, o, u) {
  return { latestValues: mN(s, o, u, e), renderState: i() };
}
function mN(e, i, s, o) {
  const u = {},
    f = o(e, {});
  for (const b in f) u[b] = Wo(f[b]);
  let { initial: d, animate: h } = e;
  const m = Dl(e),
    p = a1(e);
  i &&
    p &&
    !m &&
    e.inherit !== !1 &&
    (d === void 0 && (d = i.initial), h === void 0 && (h = i.animate));
  let y = s ? s.initial === !1 : !1;
  y = y || d === !1;
  const v = y ? h : d;
  if (v && typeof v != "boolean" && !Ol(v)) {
    const b = Array.isArray(v) ? v : [v];
    for (let w = 0; w < b.length; w++) {
      const T = Yd(e, b[w]);
      if (T) {
        const { transitionEnd: C, transition: M, ...N } = T;
        for (const z in N) {
          let j = N[z];
          if (Array.isArray(j)) {
            const B = y ? j.length - 1 : 0;
            j = j[B];
          }
          j !== null && (u[z] = j);
        }
        for (const z in C) u[z] = C[z];
      }
    }
  }
  return u;
}
const L1 = (e) => (i, s) => {
    const o = E.useContext(Nl),
      u = E.useContext(Cd),
      f = () => hN(e, i, o, u);
    return s ? f() : yC(f);
  },
  pN = L1({ scrapeMotionValuesFromProps: $d, createRenderState: th }),
  yN = L1({ scrapeMotionValuesFromProps: g1, createRenderState: z1 }),
  gN = Symbol.for("motionComponentSymbol");
function vN(e, i, s) {
  const o = E.useRef(s);
  E.useInsertionEffect(() => {
    o.current = s;
  });
  const u = E.useRef(null);
  return E.useCallback(
    (f) => {
      f && e.onMount?.(f);
      const d = o.current;
      if (typeof d == "function")
        if (f) {
          const h = d(f);
          typeof h == "function" && (u.current = h);
        } else u.current ? (u.current(), (u.current = null)) : d(f);
      else d && (d.current = f);
      i && (f ? i.mount(f) : i.unmount());
    },
    [i]
  );
}
const P1 = E.createContext({});
function Va(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.hasOwnProperty.call(e, "current")
  );
}
function bN(e, i, s, o, u, f) {
  const { visualElement: d } = E.useContext(Nl),
    h = E.useContext(N1),
    m = E.useContext(Cd),
    p = E.useContext(D1),
    y = p.reducedMotion,
    v = p.skipAnimations,
    b = E.useRef(null),
    w = E.useRef(!1);
  (o = o || h.renderer),
    !b.current &&
      o &&
      ((b.current = o(e, {
        visualState: i,
        parent: d,
        props: s,
        presenceContext: m,
        blockInitialAnimation: m ? m.initial === !1 : !1,
        reducedMotionConfig: y,
        skipAnimations: v,
        isSVG: f,
      })),
      w.current && b.current && (b.current.manuallyAnimateOnMount = !0));
  const T = b.current,
    C = E.useContext(P1);
  T &&
    !T.projection &&
    u &&
    (T.type === "html" || T.type === "svg") &&
    xN(b.current, s, u, C);
  const M = E.useRef(!1);
  E.useInsertionEffect(() => {
    T && M.current && T.update(s, m);
  });
  const N = s[Fx],
    z = E.useRef(
      !!N &&
        typeof window < "u" &&
        !window.MotionHandoffIsComplete?.(N) &&
        window.MotionHasOptimisedAnimation?.(N)
    );
  return (
    vC(() => {
      (w.current = !0),
        T &&
          ((M.current = !0),
          (window.MotionIsMounted = !0),
          T.updateFeatures(),
          T.scheduleRenderMicrotask(),
          z.current && T.animationState && T.animationState.animateChanges());
    }),
    E.useEffect(() => {
      T &&
        (!z.current && T.animationState && T.animationState.animateChanges(),
        z.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(N);
          }),
          (z.current = !1)),
        (T.enteringChildren = void 0));
    }),
    T
  );
}
function xN(e, i, s, o) {
  const {
    layoutId: u,
    layout: f,
    drag: d,
    dragConstraints: h,
    layoutScroll: m,
    layoutRoot: p,
    layoutCrossfade: y,
  } = i;
  (e.projection = new s(
    e.latestValues,
    i["data-framer-portal-id"] ? void 0 : k1(e.parent)
  )),
    e.projection.setOptions({
      layoutId: u,
      layout: f,
      alwaysMeasureLayout: !!d || (h && Va(h)),
      visualElement: e,
      animationType: typeof f == "string" ? f : "both",
      initialPromotionConfig: o,
      crossfade: y,
      layoutScroll: m,
      layoutRoot: p,
    });
}
function k1(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : k1(e.parent);
}
function yf(e, { forwardMotionProps: i = !1, type: s } = {}, o, u) {
  o && eN(o);
  const f = s ? s === "svg" : eh(e),
    d = f ? yN : pN;
  function h(p, y) {
    let v;
    const b = { ...E.useContext(D1), ...p, layoutId: SN(p) },
      { isStatic: w } = b,
      T = rN(p),
      C = d(p, w);
    if (!w && typeof window < "u") {
      wN();
      const M = TN(b);
      (v = M.MeasureLayout),
        (T.visualElement = bN(e, C, b, u, M.ProjectionNode, f));
    }
    return R.jsxs(Nl.Provider, {
      value: T,
      children: [
        v && T.visualElement
          ? R.jsx(v, { visualElement: T.visualElement, ...b })
          : null,
        dN(e, p, vN(C, T.visualElement, y), C, w, i, f),
      ],
    });
  }
  h.displayName = `motion.${
    typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`
  }`;
  const m = E.forwardRef(h);
  return (m[gN] = e), m;
}
function SN({ layoutId: e }) {
  const i = E.useContext(ix).id;
  return i && e !== void 0 ? i + "-" + e : e;
}
function wN(e, i) {
  E.useContext(N1).strict;
}
function TN(e) {
  const i = j1(),
    { drag: s, layout: o } = i;
  if (!s && !o) return {};
  const u = { ...s, ...o };
  return {
    MeasureLayout:
      s?.isEnabled(e) || o?.isEnabled(e) ? u.MeasureLayout : void 0,
    ProjectionNode: u.ProjectionNode,
  };
}
function EN(e, i) {
  if (typeof Proxy > "u") return yf;
  const s = new Map(),
    o = (f, d) => yf(f, d, e, i),
    u = (f, d) => o(f, d);
  return new Proxy(u, {
    get: (f, d) =>
      d === "create"
        ? o
        : (s.has(d) || s.set(d, yf(d, void 0, e, i)), s.get(d)),
  });
}
const AN = (e, i) =>
  i.isSVG ?? eh(e)
    ? new lD(i)
    : new nD(i, { allowProjection: e !== E.Fragment });
class RN extends Si {
  constructor(i) {
    super(i), i.animationState || (i.animationState = hD(i));
  }
  updateAnimationControlsSubscription() {
    const { animate: i } = this.node.getProps();
    Ol(i) && (this.unmountControls = i.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: i } = this.node.getProps(),
      { animate: s } = this.node.prevProps || {};
    i !== s && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let CN = 0;
class MN extends Si {
  constructor() {
    super(...arguments), (this.id = CN++);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: i, onExitComplete: s } = this.node.presenceContext,
      { isPresent: o } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || i === o) return;
    const u = this.node.animationState.setActive("exit", !i);
    s &&
      !i &&
      u.then(() => {
        s(this.id);
      });
  }
  mount() {
    const { register: i, onExitComplete: s } = this.node.presenceContext || {};
    s && s(this.id), i && (this.unmount = i(this.id));
  }
  unmount() {}
}
const ON = { animation: { Feature: RN }, exit: { Feature: MN } };
function vr(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const DN = (e) => (i) => Qd(i) && e(i, vr(i));
function ir(e, i, s, o) {
  return fr(e, i, DN(s), o);
}
const U1 = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  Jv = (e, i) => Math.abs(e - i);
function NN(e, i) {
  const s = Jv(e.x, i.x),
    o = Jv(e.y, i.y);
  return Math.sqrt(s ** 2 + o ** 2);
}
const $v = new Set(["auto", "scroll"]);
class B1 {
  constructor(
    i,
    s,
    {
      transformPagePoint: o,
      contextWindow: u = window,
      dragSnapToOrigin: f = !1,
      distanceThreshold: d = 3,
      element: h,
    } = {}
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (w) => {
        this.handleScroll(w.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const w = vf(this.lastMoveEventInfo, this.history),
          T = this.startEvent !== null,
          C = NN(w.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!T && !C) return;
        const { point: M } = w,
          { timestamp: N } = re;
        this.history.push({ ...M, timestamp: N });
        const { onStart: z, onMove: j } = this.handlers;
        T ||
          (z && z(this.lastMoveEvent, w),
          (this.startEvent = this.lastMoveEvent)),
          j && j(this.lastMoveEvent, w);
      }),
      (this.handlePointerMove = (w, T) => {
        (this.lastMoveEvent = w),
          (this.lastMoveEventInfo = gf(T, this.transformPagePoint)),
          zt.update(this.updatePoint, !0);
      }),
      (this.handlePointerUp = (w, T) => {
        this.end();
        const { onEnd: C, onSessionEnd: M, resumeAnimation: N } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && N && N(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const z = vf(
          w.type === "pointercancel"
            ? this.lastMoveEventInfo
            : gf(T, this.transformPagePoint),
          this.history
        );
        this.startEvent && C && C(w, z), M && M(w, z);
      }),
      !Qd(i))
    )
      return;
    (this.dragSnapToOrigin = f),
      (this.handlers = s),
      (this.transformPagePoint = o),
      (this.distanceThreshold = d),
      (this.contextWindow = u || window);
    const m = vr(i),
      p = gf(m, this.transformPagePoint),
      { point: y } = p,
      { timestamp: v } = re;
    this.history = [{ ...y, timestamp: v }];
    const { onSessionStart: b } = s;
    b && b(i, vf(p, this.history)),
      (this.removeListeners = pr(
        ir(this.contextWindow, "pointermove", this.handlePointerMove),
        ir(this.contextWindow, "pointerup", this.handlePointerUp),
        ir(this.contextWindow, "pointercancel", this.handlePointerUp)
      )),
      h && this.startScrollTracking(h);
  }
  startScrollTracking(i) {
    let s = i.parentElement;
    for (; s; ) {
      const o = getComputedStyle(s);
      ($v.has(o.overflowX) || $v.has(o.overflowY)) &&
        this.scrollPositions.set(s, { x: s.scrollLeft, y: s.scrollTop }),
        (s = s.parentElement);
    }
    this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, { capture: !0 }),
      window.addEventListener("scroll", this.onWindowScroll),
      (this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll);
      });
  }
  handleScroll(i) {
    const s = this.scrollPositions.get(i);
    if (!s) return;
    const o = i === window,
      u = o
        ? { x: window.scrollX, y: window.scrollY }
        : { x: i.scrollLeft, y: i.scrollTop },
      f = { x: u.x - s.x, y: u.y - s.y };
    (f.x === 0 && f.y === 0) ||
      (o
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += f.x),
          (this.lastMoveEventInfo.point.y += f.y))
        : this.history.length > 0 &&
          ((this.history[0].x -= f.x), (this.history[0].y -= f.y)),
      this.scrollPositions.set(i, u),
      zt.update(this.updatePoint, !0));
  }
  updateHandlers(i) {
    this.handlers = i;
  }
  end() {
    this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      bi(this.updatePoint);
  }
}
function gf(e, i) {
  return i ? { point: i(e.point) } : e;
}
function t0(e, i) {
  return { x: e.x - i.x, y: e.y - i.y };
}
function vf({ point: e }, i) {
  return {
    point: e,
    delta: t0(e, H1(i)),
    offset: t0(e, jN(i)),
    velocity: _N(i, 0.1),
  };
}
function jN(e) {
  return e[0];
}
function H1(e) {
  return e[e.length - 1];
}
function _N(e, i) {
  if (e.length < 2) return { x: 0, y: 0 };
  let s = e.length - 1,
    o = null;
  const u = H1(e);
  for (; s >= 0 && ((o = e[s]), !(u.timestamp - o.timestamp > tn(i))); ) s--;
  if (!o) return { x: 0, y: 0 };
  o === e[0] &&
    e.length > 2 &&
    u.timestamp - o.timestamp > tn(i) * 2 &&
    (o = e[1]);
  const f = Fe(u.timestamp - o.timestamp);
  if (f === 0) return { x: 0, y: 0 };
  const d = { x: (u.x - o.x) / f, y: (u.y - o.y) / f };
  return d.x === 1 / 0 && (d.x = 0), d.y === 1 / 0 && (d.y = 0), d;
}
function VN(e, { min: i, max: s }, o) {
  return (
    i !== void 0 && e < i
      ? (e = o ? Ut(i, e, o.min) : Math.max(e, i))
      : s !== void 0 && e > s && (e = o ? Ut(s, e, o.max) : Math.min(e, s)),
    e
  );
}
function e0(e, i, s) {
  return {
    min: i !== void 0 ? e.min + i : void 0,
    max: s !== void 0 ? e.max + s - (e.max - e.min) : void 0,
  };
}
function zN(e, { top: i, left: s, bottom: o, right: u }) {
  return { x: e0(e.x, s, u), y: e0(e.y, i, o) };
}
function n0(e, i) {
  let s = i.min - e.min,
    o = i.max - e.max;
  return i.max - i.min < e.max - e.min && ([s, o] = [o, s]), { min: s, max: o };
}
function LN(e, i) {
  return { x: n0(e.x, i.x), y: n0(e.y, i.y) };
}
function PN(e, i) {
  let s = 0.5;
  const o = pe(e),
    u = pe(i);
  return (
    u > o
      ? (s = or(i.min, i.max - o, e.min))
      : o > u && (s = or(e.min, e.max - u, i.min)),
    gn(0, 1, s)
  );
}
function kN(e, i) {
  const s = {};
  return (
    i.min !== void 0 && (s.min = i.min - e.min),
    i.max !== void 0 && (s.max = i.max - e.min),
    s
  );
}
const ad = 0.35;
function UN(e = ad) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = ad),
    { x: i0(e, "left", "right"), y: i0(e, "top", "bottom") }
  );
}
function i0(e, i, s) {
  return { min: a0(e, i), max: a0(e, s) };
}
function a0(e, i) {
  return typeof e == "number" ? e : e[i] || 0;
}
const BN = new WeakMap();
class HN {
  constructor(i) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Wt()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = i);
  }
  start(i, { snapToCursor: s = !1, distanceThreshold: o } = {}) {
    const { presenceContext: u } = this.visualElement;
    if (u && u.isPresent === !1) return;
    const f = (v) => {
        s && this.snapToCursor(vr(v).point), this.stopAnimation();
      },
      d = (v, b) => {
        const { drag: w, dragPropagation: T, onDragStart: C } = this.getProps();
        if (
          w &&
          !T &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = SO(w)),
          !this.openDragLock)
        )
          return;
        (this.latestPointerEvent = v),
          (this.latestPanInfo = b),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          hn((N) => {
            let z = this.getAxisMotionValue(N).get() || 0;
            if (yn.test(z)) {
              const { projection: j } = this.visualElement;
              if (j && j.layout) {
                const B = j.layout.layoutBox[N];
                B && (z = pe(B) * (parseFloat(z) / 100));
              }
            }
            this.originPoint[N] = z;
          }),
          C && zt.update(() => C(v, b), !1, !0),
          If(this.visualElement, "transform");
        const { animationState: M } = this.visualElement;
        M && M.setActive("whileDrag", !0);
      },
      h = (v, b) => {
        (this.latestPointerEvent = v), (this.latestPanInfo = b);
        const {
          dragPropagation: w,
          dragDirectionLock: T,
          onDirectionLock: C,
          onDrag: M,
        } = this.getProps();
        if (!w && !this.openDragLock) return;
        const { offset: N } = b;
        if (T && this.currentDirection === null) {
          (this.currentDirection = GN(N)),
            this.currentDirection !== null && C && C(this.currentDirection);
          return;
        }
        this.updateAxis("x", b.point, N),
          this.updateAxis("y", b.point, N),
          this.visualElement.render(),
          M && zt.update(() => M(v, b), !1, !0);
      },
      m = (v, b) => {
        (this.latestPointerEvent = v),
          (this.latestPanInfo = b),
          this.stop(v, b),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null);
      },
      p = () => {
        const { dragSnapToOrigin: v } = this.getProps();
        (v || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      },
      { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new B1(
      i,
      {
        onSessionStart: f,
        onStart: d,
        onMove: h,
        onSessionEnd: m,
        resumeAnimation: p,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: y,
        distanceThreshold: o,
        contextWindow: U1(this.visualElement),
        element: this.visualElement.current,
      }
    );
  }
  stop(i, s) {
    const o = i || this.latestPointerEvent,
      u = s || this.latestPanInfo,
      f = this.isDragging;
    if ((this.cancel(), !f || !u || !o)) return;
    const { velocity: d } = u;
    this.startAnimation(d);
    const { onDragEnd: h } = this.getProps();
    h && zt.postRender(() => h(o, u));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: i, animationState: s } = this.visualElement;
    i && (i.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: o } = this.getProps();
    !o &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      s && s.setActive("whileDrag", !1);
  }
  endPanSession() {
    this.panSession && this.panSession.end(), (this.panSession = void 0);
  }
  updateAxis(i, s, o) {
    const { drag: u } = this.getProps();
    if (!o || !qo(i, u, this.currentDirection)) return;
    const f = this.getAxisMotionValue(i);
    let d = this.originPoint[i] + o[i];
    this.constraints &&
      this.constraints[i] &&
      (d = VN(d, this.constraints[i], this.elastic[i])),
      f.set(d);
  }
  resolveConstraints() {
    const { dragConstraints: i, dragElastic: s } = this.getProps(),
      o =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      u = this.constraints;
    i && Va(i)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : i && o
      ? (this.constraints = zN(o.layoutBox, i))
      : (this.constraints = !1),
      (this.elastic = UN(s)),
      u !== this.constraints &&
        !Va(i) &&
        o &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        hn((f) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(f) &&
            (this.constraints[f] = kN(o.layoutBox[f], this.constraints[f]));
        });
  }
  resolveRefConstraints() {
    const { dragConstraints: i, onMeasureDragConstraints: s } = this.getProps();
    if (!i || !Va(i)) return !1;
    const o = i.current,
      { projection: u } = this.visualElement;
    if (!u || !u.layout) return !1;
    const f = IO(o, u.root, this.visualElement.getTransformPagePoint());
    let d = LN(u.layout.layoutBox, f);
    if (s) {
      const h = s(KO(d));
      (this.hasMutatedConstraints = !!h), h && (d = l1(h));
    }
    return d;
  }
  startAnimation(i) {
    const {
        drag: s,
        dragMomentum: o,
        dragElastic: u,
        dragTransition: f,
        dragSnapToOrigin: d,
        onDragTransitionEnd: h,
      } = this.getProps(),
      m = this.constraints || {},
      p = hn((y) => {
        if (!qo(y, s, this.currentDirection)) return;
        let v = (m && m[y]) || {};
        d && (v = { min: 0, max: 0 });
        const b = u ? 200 : 1e6,
          w = u ? 40 : 1e7,
          T = {
            type: "inertia",
            velocity: o ? i[y] : 0,
            bounceStiffness: b,
            bounceDamping: w,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...f,
            ...v,
          };
        return this.startAxisValueAnimation(y, T);
      });
    return Promise.all(p).then(h);
  }
  startAxisValueAnimation(i, s) {
    const o = this.getAxisMotionValue(i);
    return (
      If(this.visualElement, i), o.start(Gd(i, o, 0, s, this.visualElement, !1))
    );
  }
  stopAnimation() {
    hn((i) => this.getAxisMotionValue(i).stop());
  }
  getAxisMotionValue(i) {
    const s = `_drag${i.toUpperCase()}`,
      o = this.visualElement.getProps(),
      u = o[s];
    return (
      u ||
      this.visualElement.getValue(i, (o.initial ? o.initial[i] : void 0) || 0)
    );
  }
  snapToCursor(i) {
    hn((s) => {
      const { drag: o } = this.getProps();
      if (!qo(s, o, this.currentDirection)) return;
      const { projection: u } = this.visualElement,
        f = this.getAxisMotionValue(s);
      if (u && u.layout) {
        const { min: d, max: h } = u.layout.layoutBox[s],
          m = f.get() || 0;
        f.set(i[s] - Ut(d, h, 0.5) + m);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: i, dragConstraints: s } = this.getProps(),
      { projection: o } = this.visualElement;
    if (!Va(s) || !o || !this.constraints) return;
    this.stopAnimation();
    const u = { x: 0, y: 0 };
    hn((d) => {
      const h = this.getAxisMotionValue(d);
      if (h && this.constraints !== !1) {
        const m = h.get();
        u[d] = PN({ min: m, max: m }, this.constraints[d]);
      }
    });
    const { transformTemplate: f } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = f ? f({}, "") : "none"),
      o.root && o.root.updateScroll(),
      o.updateLayout(),
      (this.constraints = !1),
      this.resolveConstraints(),
      hn((d) => {
        if (!qo(d, i, null)) return;
        const h = this.getAxisMotionValue(d),
          { min: m, max: p } = this.constraints[d];
        h.set(Ut(m, p, u[d]));
      }),
      this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current) return;
    BN.set(this.visualElement, this);
    const i = this.visualElement.current,
      s = ir(i, "pointerdown", (p) => {
        const { drag: y, dragListener: v = !0 } = this.getProps(),
          b = p.target,
          w = b !== i && CO(b);
        y && v && !w && this.start(p);
      });
    let o;
    const u = () => {
        const { dragConstraints: p } = this.getProps();
        Va(p) &&
          p.current &&
          ((this.constraints = this.resolveRefConstraints()),
          o ||
            (o = qN(i, p.current, () =>
              this.scalePositionWithinConstraints()
            )));
      },
      { projection: f } = this.visualElement,
      d = f.addEventListener("measure", u);
    f && !f.layout && (f.root && f.root.updateScroll(), f.updateLayout()),
      zt.read(u);
    const h = fr(window, "resize", () => this.scalePositionWithinConstraints()),
      m = f.addEventListener(
        "didUpdate",
        ({ delta: p, hasLayoutChanged: y }) => {
          this.isDragging &&
            y &&
            (hn((v) => {
              const b = this.getAxisMotionValue(v);
              b &&
                ((this.originPoint[v] += p[v].translate),
                b.set(b.get() + p[v].translate));
            }),
            this.visualElement.render());
        }
      );
    return () => {
      h(), s(), d(), m && m(), o && o();
    };
  }
  getProps() {
    const i = this.visualElement.getProps(),
      {
        drag: s = !1,
        dragDirectionLock: o = !1,
        dragPropagation: u = !1,
        dragConstraints: f = !1,
        dragElastic: d = ad,
        dragMomentum: h = !0,
      } = i;
    return {
      ...i,
      drag: s,
      dragDirectionLock: o,
      dragPropagation: u,
      dragConstraints: f,
      dragElastic: d,
      dragMomentum: h,
    };
  }
}
function s0(e) {
  let i = !0;
  return () => {
    if (i) {
      i = !1;
      return;
    }
    e();
  };
}
function qN(e, i, s) {
  const o = hv(e, s0(s)),
    u = hv(i, s0(s));
  return () => {
    o(), u();
  };
}
function qo(e, i, s) {
  return (i === !0 || i === e) && (s === null || s === e);
}
function GN(e, i = 10) {
  let s = null;
  return Math.abs(e.y) > i ? (s = "y") : Math.abs(e.x) > i && (s = "x"), s;
}
class YN extends Si {
  constructor(i) {
    super(i),
      (this.removeGroupControls = Xe),
      (this.removeListeners = Xe),
      (this.controls = new HN(i));
  }
  mount() {
    const { dragControls: i } = this.node.getProps();
    i && (this.removeGroupControls = i.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Xe);
  }
  update() {
    const { dragControls: i } = this.node.getProps(),
      { dragControls: s } = this.node.prevProps || {};
    i !== s &&
      (this.removeGroupControls(),
      i && (this.removeGroupControls = i.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession();
  }
}
const bf = (e) => (i, s) => {
  e && zt.update(() => e(i, s), !1, !0);
};
class FN extends Si {
  constructor() {
    super(...arguments), (this.removePointerDownListener = Xe);
  }
  onPointerDown(i) {
    this.session = new B1(i, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: U1(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: i,
      onPanStart: s,
      onPan: o,
      onPanEnd: u,
    } = this.node.getProps();
    return {
      onSessionStart: bf(i),
      onStart: bf(s),
      onMove: bf(o),
      onEnd: (f, d) => {
        delete this.session, u && zt.postRender(() => u(f, d));
      },
    };
  }
  mount() {
    this.removePointerDownListener = ir(this.node.current, "pointerdown", (i) =>
      this.onPointerDown(i)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let xf = !1;
class XN extends E.Component {
  componentDidMount() {
    const {
        visualElement: i,
        layoutGroup: s,
        switchLayoutGroup: o,
        layoutId: u,
      } = this.props,
      { projection: f } = i;
    f &&
      (s.group && s.group.add(f),
      o && o.register && u && o.register(f),
      xf && f.root.didUpdate(),
      f.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      f.setOptions({
        ...f.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      (Jo.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(i) {
    const {
        layoutDependency: s,
        visualElement: o,
        drag: u,
        isPresent: f,
      } = this.props,
      { projection: d } = o;
    return (
      d &&
        ((d.isPresent = f),
        i.layoutDependency !== s &&
          d.setOptions({ ...d.options, layoutDependency: s }),
        (xf = !0),
        u || i.layoutDependency !== s || s === void 0 || i.isPresent !== f
          ? d.willUpdate()
          : this.safeToRemove(),
        i.isPresent !== f &&
          (f
            ? d.promote()
            : d.relegate() ||
              zt.postRender(() => {
                const h = d.getStack();
                (!h || !h.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: i } = this.props.visualElement;
    i &&
      (i.root.didUpdate(),
      Kd.postRender(() => {
        !i.currentAnimation && i.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: i,
        layoutGroup: s,
        switchLayoutGroup: o,
      } = this.props,
      { projection: u } = i;
    (xf = !0),
      u &&
        (u.scheduleCheckAfterUnmount(),
        s && s.group && s.group.remove(u),
        o && o.deregister && o.deregister(u));
  }
  safeToRemove() {
    const { safeToRemove: i } = this.props;
    i && i();
  }
  render() {
    return null;
  }
}
function q1(e) {
  const [i, s] = $D(),
    o = E.useContext(ix);
  return R.jsx(XN, {
    ...e,
    layoutGroup: o,
    switchLayoutGroup: E.useContext(P1),
    isPresent: i,
    safeToRemove: s,
  });
}
const KN = {
  pan: { Feature: FN },
  drag: { Feature: YN, ProjectionNode: O1, MeasureLayout: q1 },
};
function r0(e, i, s) {
  const { props: o } = e;
  e.animationState &&
    o.whileHover &&
    e.animationState.setActive("whileHover", s === "Start");
  const u = "onHover" + s,
    f = o[u];
  f && zt.postRender(() => f(i, vr(i)));
}
class QN extends Si {
  mount() {
    const { current: i } = this.node;
    i &&
      (this.unmount = TO(
        i,
        (s, o) => (r0(this.node, o, "Start"), (u) => r0(this.node, u, "End"))
      ));
  }
  unmount() {}
}
class ZN extends Si {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let i = !1;
    try {
      i = this.node.current.matches(":focus-visible");
    } catch {
      i = !0;
    }
    !i ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = pr(
      fr(this.node.current, "focus", () => this.onFocus()),
      fr(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() {}
}
function o0(e, i, s) {
  const { props: o } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState &&
    o.whileTap &&
    e.animationState.setActive("whileTap", s === "Start");
  const u = "onTap" + (s === "End" ? "" : s),
    f = o[u];
  f && zt.postRender(() => f(i, vr(i)));
}
class IN extends Si {
  mount() {
    const { current: i } = this.node;
    if (!i) return;
    const { globalTapTarget: s, propagate: o } = this.node.props;
    this.unmount = OO(
      i,
      (u, f) => (
        o0(this.node, f, "Start"),
        (d, { success: h }) => o0(this.node, d, h ? "End" : "Cancel")
      ),
      { useGlobalTarget: s, stopPropagation: o?.tap === !1 }
    );
  }
  unmount() {}
}
const sd = new WeakMap(),
  Sf = new WeakMap(),
  WN = (e) => {
    const i = sd.get(e.target);
    i && i(e);
  },
  JN = (e) => {
    e.forEach(WN);
  };
function $N({ root: e, ...i }) {
  const s = e || document;
  Sf.has(s) || Sf.set(s, {});
  const o = Sf.get(s),
    u = JSON.stringify(i);
  return o[u] || (o[u] = new IntersectionObserver(JN, { root: e, ...i })), o[u];
}
function t3(e, i, s) {
  const o = $N(i);
  return (
    sd.set(e, s),
    o.observe(e),
    () => {
      sd.delete(e), o.unobserve(e);
    }
  );
}
const e3 = { some: 0, all: 1 };
class n3 extends Si {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.unmount();
    const { viewport: i = {} } = this.node.getProps(),
      { root: s, margin: o, amount: u = "some", once: f } = i,
      d = {
        root: s ? s.current : void 0,
        rootMargin: o,
        threshold: typeof u == "number" ? u : e3[u],
      },
      h = (m) => {
        const { isIntersecting: p } = m;
        if (
          this.isInView === p ||
          ((this.isInView = p), f && !p && this.hasEnteredView)
        )
          return;
        p && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", p);
        const { onViewportEnter: y, onViewportLeave: v } = this.node.getProps(),
          b = p ? y : v;
        b && b(m);
      };
    return t3(this.node.current, d, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: i, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(i3(i, s)) && this.startObserver();
  }
  unmount() {}
}
function i3({ viewport: e = {} }, { viewport: i = {} } = {}) {
  return (s) => e[s] !== i[s];
}
const a3 = {
    inView: { Feature: n3 },
    tap: { Feature: IN },
    focus: { Feature: ZN },
    hover: { Feature: QN },
  },
  s3 = { layout: { ProjectionNode: O1, MeasureLayout: q1 } },
  r3 = { ...ON, ...a3, ...KN, ...s3 },
  Se = EN(r3, AN);
function o3() {
  return R.jsxs(Se.nav, {
    initial: { y: -100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.8, ease: "easeOut" },
    className:
      "fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8 md:py-6 flex items-center justify-between",
    children: [
      R.jsx("div", {
        className:
          "absolute inset-0 bg-background/30 backdrop-blur-md border-b border-white/5 -z-10",
      }),
      R.jsxs("div", {
        className: "flex items-center gap-3",
        children: [
          R.jsx("div", {
            className:
              "w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border border-primary/50 shadow-[0_0_15px_rgba(255,215,0,0.3)]",
            children: R.jsx("img", {
              src: "/header-icon.png",
              alt: "Asteroid Floki Icon",
              className: "w-full h-full object-cover",
            }),
          }),
          R.jsxs("div", {
            className: "flex flex-col",
            children: [
              R.jsx("span", {
                className:
                  "font-serif font-bold text-lg md:text-xl tracking-wider text-white",
                children: "ASTEROID FLOKI",
              }),
              R.jsxs("div", {
                className: "flex items-center gap-2",
                children: [
                  R.jsx("span", {
                    className:
                      "text-[10px] md:text-xs font-mono text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20",
                    children: "$ASTEROIDFLOKI",
                  }),
                  R.jsx("span", {
                    className:
                      "text-[10px] md:text-xs font-mono text-accent/80 bg-accent/10 px-2 py-0.5 rounded-full border border-accent/20",
                    children: "ETHEREUM",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      R.jsx("a", {
        href: "https://app.uniswap.org/swap?outputCurrency=0x8142f53634E6e1E4F531827e1d024651facC35B8&chain=mainnet",
        target: "_blank",
        rel: "noopener noreferrer",
        "data-testid": "button-buy-nav",
        className:
          "font-mono font-bold text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full text-black transition-all duration-200 active:scale-95",
        style: {
          background: "linear-gradient(135deg, #FF6B00, #FFD700)",
          boxShadow: "0 0 16px rgba(255,107,0,0.35)",
        },
        children: "BUY NOW",
      }),
    ],
  });
}
const l3 = ib(
  "whitespace-nowrap inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover-elevate ",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow-xs",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow-xs",
        outline: "text-foreground border [border-color:var(--badge-outline)]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);
function u3({ className: e, variant: i, ...s }) {
  return R.jsx("div", { className: Te(l3({ variant: i }), e), ...s });
}
const l0 = "0x8142f53634E6e1E4F531827e1d024651facC35B8";
function c3() {
  const [e, i] = E.useState(!1);
  function s() {
    navigator.clipboard.writeText(l0), i(!0), setTimeout(() => i(!1), 2e3);
  }
  return R.jsxs("section", {
    className:
      "relative min-h-[100dvh] flex flex-col items-center justify-center pt-20 overflow-hidden z-10",
    children: [
      R.jsx("div", {
        className:
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[140px] -z-10 pointer-events-none",
      }),
      R.jsxs("div", {
        className:
          "container mx-auto px-4 flex flex-col items-center text-center",
        children: [
          R.jsx(Se.div, {
            initial: { scale: 0.8, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            transition: { duration: 1, ease: "easeOut" },
            className: "relative mb-8",
            children: R.jsx("img", {
              src: "/logo.png",
              alt: "Asteroid Floki",
              className:
                "w-72 h-72 md:w-[420px] md:h-[420px] lg:w-[500px] lg:h-[500px] object-contain relative z-10 animate-float",
              style: { filter: "drop-shadow(0 0 12px rgba(255,107,0,0.25))" },
            }),
          }),
          R.jsxs(Se.button, {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2 },
            onClick: s,
            "data-testid": "button-contract-address",
            className:
              "flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-white/60 font-mono text-xs tracking-wider transition-all duration-200 hover:border-[#FFD700]/50 hover:text-white/90 active:scale-95 mb-2",
            children: [
              R.jsx("span", {
                className:
                  "text-[#9B30FF] text-[10px] font-bold tracking-[0.2em] uppercase",
                children: "CA",
              }),
              R.jsx("span", { children: l0 }),
              e
                ? R.jsx(CA, {
                    className: "w-3.5 h-3.5 text-green-400 flex-shrink-0",
                  })
                : R.jsx(NA, { className: "w-3.5 h-3.5 flex-shrink-0" }),
            ],
          }),
          R.jsxs(Se.div, {
            initial: { y: 30, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { duration: 0.8, delay: 0.3, ease: "easeOut" },
            className: "space-y-4",
            children: [
              R.jsx(u3, {
                variant: "outline",
                className:
                  "font-mono text-sm border-primary/50 text-primary bg-primary/10 backdrop-blur-sm px-4 py-1",
                children: "$ASTEROIDFLOKI",
              }),
              R.jsxs("h1", {
                className:
                  "text-5xl md:text-7xl lg:text-8xl font-bold font-serif tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-white drop-shadow-lg",
                children: ["ASTEROID", R.jsx("br", {}), "FLOKI"],
              }),
              R.jsx("p", {
                className:
                  "max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground font-sans mt-6",
                children:
                  "A cosmic tribute to Liv Perrotto, an inspiring young artist, and Asteroid, the official SpaceX mascot flying among the stars.",
              }),
            ],
          }),
          R.jsx(Se.div, {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 1, duration: 1 },
            className: "mt-16 animate-bounce text-white/50",
            children: R.jsx("svg", {
              width: "24",
              height: "24",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: R.jsx("path", { d: "m6 9 6 6 6-6" }),
            }),
          }),
        ],
      }),
    ],
  });
}
function f3() {
  const e = Array(10).fill("ASTEROID FLOKI • $ASTEROIDFLOKI • ETHEREUM •");
  return R.jsx("div", {
    className:
      "relative w-full overflow-hidden bg-primary text-primary-foreground py-3 border-y border-primary/50 z-20 shadow-[0_0_20px_rgba(255,215,0,0.2)]",
    children: R.jsxs("div", {
      className:
        "flex whitespace-nowrap animate-ticker font-mono font-bold text-sm md:text-base tracking-widest",
      children: [
        R.jsx("div", {
          className: "flex gap-4 px-2",
          children: e.map((i, s) => R.jsx("span", { children: i }, s)),
        }),
        R.jsx("div", {
          className: "flex gap-4 px-2",
          children: e.map((i, s) => R.jsx("span", { children: i }, `dup-${s}`)),
        }),
      ],
    }),
  });
}
const wf = [
  {
    title: "Liv Perrotto and the Story of Asteroid",
    subtitle:
      "From a Young Artist's Drawing Inspired by Elon Musk's Shiba Inu Floki to SpaceX's Official Mascot",
    content: null,
    isHeader: !0,
  },
  {
    title: "The Origin",
    content: `Olivia 'Liv' Perrotto was a bright, space-loving 11-year-old (later a 15-year-old pediatric cancer patient) who dreamed of the stars even while battling cancer. In January 2022, the crew of the Polaris Program—SpaceX's civilian astronaut mission—invited her to design the official zero-gravity indicator for their upcoming Polaris Dawn flight. A zero-g indicator is a small object that floats inside the spacecraft capsule the moment the vehicle reaches microgravity, serving as a joyful visual signal that weightlessness has begun.

Liv sketched her design in about 30 minutes: a cute Shiba Inu astronaut plush toy she named Asteroid. She explicitly based the character on Elon Musk's own Shiba Inu dog, Floki. In her own words: 'My main idea for Asteroid was based on Elon's dog, Floki… I've always loved Shibas. They have always been really cute. And then when I heard Elon got Floki, I was like, Done.'

The Polaris Dawn team turned her quick sketch into a real plush toy. On September 10, 2024, Asteroid flew aboard the Dragon spacecraft during the historic Polaris Dawn mission—the first-ever civilian spacewalk. The little Shiba Inu astronaut floated weightlessly in the cabin, delighting the crew and millions watching from Earth. Merchandise sales of the plush raised millions of dollars for St. Jude Children's Research Hospital, turning Liv's creation into a powerful force for good.`,
  },
  {
    title: "Floki's Story: The Real-Life Inspiration",
    content: `Elon Musk welcomed his Shiba Inu puppy Floki into the family around June 2021. He publicly announced the name on X (formerly Twitter), drawing directly from Norse history. Floki is named after Flóki Vilgerðarson (also known as Hrafna-Flóki or 'Raven Floki'), the legendary Viking explorer from the Icelandic sagas. In the 9th century, Flóki used ravens to help him navigate and discover Iceland—one of the great voyages of the Viking Age. Elon has often shared photos and playful updates about his dog, sometimes jokingly calling Floki the 'CEO of X.' Floki quickly became a beloved part of Musk's public persona, inspiring everything from fan art to meme culture.

Liv, a lifelong Shiba Inu fan, saw Elon's posts about Floki and immediately knew her zero-g indicator should capture that same adorable, adventurous spirit. Asteroid wasn't just any plush—it was a loving tribute to Floki, reimagined as a space-faring Shiba Inu astronaut.`,
  },
  {
    title: "Liv's Final Wish and the Dream Come True",
    content: `Before she passed away earlier in 2026 after her courageous battle with cancer, Liv wrote a heartfelt list of eight questions for Elon Musk on Pusheen stationery. Her final question was simple and full of hope: 'Can you make Asteroid—the Shiba Inu zero-g indicator she designed for the Polaris Dawn mission—the mascot for SpaceX?'

After Liv's passing, her mother Rebecca Perrotto bravely shared the list and Liv's story publicly. The heartfelt tale went viral. Elon Musk responded to the posts and, in a touching reply, simply said 'Ok' accompanied by a smiley face—confirming that Asteroid would indeed become SpaceX's official mascot.

On April 19, 2026, the community celebrated: 'Liv, we did it! Asteroid is now the official mascot of SpaceX! Thank you for bringing Asteroid to life… Your dream has come true!'

Asteroid now officially represents SpaceX's spirit of exploration, wonder, and resilience—honoring a brave young girl's creativity, her love of dogs and space, and the real Shiba Inu (Floki) who inspired it all. What began as a 30-minute sketch by an 11-year-old has become a permanent symbol flying with future missions, a floating reminder in zero gravity, and now the face of the company that is taking humanity to the stars.

Liv's legacy lives on not only in space but in the hearts of everyone who hears her story: one small drawing, one big dream, and one very special Shiba Inu that connected a girl on Earth with the cosmos.`,
  },
];
function d3() {
  return R.jsx("section", {
    className: "relative z-10 py-24 px-4 container mx-auto max-w-5xl",
    children: R.jsxs("div", {
      className: "flex flex-col gap-16",
      children: [
        R.jsxs(Se.div, {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-100px" },
          transition: { duration: 0.8 },
          className: "text-center space-y-6 mb-8",
          children: [
            R.jsx("h2", {
              className:
                "text-3xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary pb-2",
              children: wf[0].title,
            }),
            R.jsx("p", {
              className:
                "text-lg md:text-2xl text-muted-foreground font-light italic max-w-3xl mx-auto",
              children: wf[0].subtitle,
            }),
          ],
        }),
        R.jsx(Se.div, {
          initial: { opacity: 0, scale: 0.9 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: !0 },
          transition: { duration: 1 },
          className: "flex justify-center my-8",
          children: R.jsxs("div", {
            className: "relative group",
            children: [
              R.jsx("div", {
                className:
                  "absolute inset-0 bg-accent/20 blur-xl rounded-full transition-all duration-700 group-hover:bg-primary/40 group-hover:blur-2xl",
              }),
              R.jsx("img", {
                src: "/header-icon.png",
                alt: "Asteroid Plush Toy",
                className:
                  "w-48 h-48 md:w-64 md:h-64 object-contain relative z-10 animate-float",
                style: { animationDuration: "8s" },
              }),
            ],
          }),
        }),
        wf.slice(1).map((e, i) =>
          R.jsxs(
            Se.div,
            {
              initial: { opacity: 0, y: 50 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, margin: "-50px" },
              transition: { duration: 0.7, delay: i * 0.1 },
              className:
                "gold-border-card relative p-8 md:p-12 rounded-3xl bg-card/40 backdrop-blur-md border shadow-2xl overflow-hidden group",
              children: [
                R.jsx("div", {
                  className:
                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none",
                }),
                R.jsxs("h3", {
                  className:
                    "text-2xl md:text-3xl font-serif font-bold text-white mb-6 flex items-center gap-4",
                  children: [
                    R.jsxs("span", {
                      className:
                        "text-primary text-sm opacity-50 font-mono tracking-widest",
                      children: ["0", i + 1],
                    }),
                    e.title,
                  ],
                }),
                R.jsx("div", {
                  className:
                    "space-y-6 text-base md:text-lg text-muted-foreground font-sans leading-relaxed",
                  children: e.content
                    ?.split(
                      `

`
                    )
                    .map((s, o) => R.jsx("p", { children: s }, o)),
                }),
              ],
            },
            i
          )
        ),
      ],
    }),
  });
}
const h3 = [
  {
    number: "01",
    title: "Create an Ethereum Wallet",
    description:
      "Download MetaMask or any Ethereum-compatible wallet from the official site. Set it up and securely store your seed phrase. Never share it with anyone.",
    icon: R.jsxs("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-7 h-7",
      children: [
        R.jsx("rect", {
          width: "18",
          height: "11",
          x: "3",
          y: "11",
          rx: "2",
          ry: "2",
        }),
        R.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
      ],
    }),
  },
  {
    number: "02",
    title: "Get ETH",
    description:
      "Purchase Ethereum (ETH) on a centralized exchange like Coinbase, Binance, or Kraken. Transfer the ETH to your wallet address.",
    icon: R.jsxs("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-7 h-7",
      children: [
        R.jsx("circle", { cx: "12", cy: "12", r: "10" }),
        R.jsx("path", { d: "M12 6v6l4 2" }),
      ],
    }),
  },
  {
    number: "03",
    title: "Go to Uniswap",
    description:
      "Visit app.uniswap.org and connect your wallet. Uniswap is the leading decentralized exchange on Ethereum where you can swap ETH for $ASTEROIDFLOKI.",
    icon: R.jsxs("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-7 h-7",
      children: [
        R.jsx("path", {
          d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
        }),
        R.jsx("path", { d: "M21 3v5h-5" }),
      ],
    }),
  },
  {
    number: "04",
    title: "Swap ETH for $ASTEROIDFLOKI",
    description:
      "Paste the $ASTEROIDFLOKI contract address into the token search. Set your slippage to 3–5%, confirm the swap, and you're onboard. Welcome to the crew.",
    icon: R.jsxs("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-7 h-7",
      children: [
        R.jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
        R.jsx("path", { d: "M2 17l10 5 10-5" }),
        R.jsx("path", { d: "M2 12l10 5 10-5" }),
      ],
    }),
  },
];
function m3() {
  return R.jsx("section", {
    className: "relative z-10 py-24 px-4",
    "data-testid": "section-how-to-buy",
    children: R.jsxs("div", {
      className: "container mx-auto max-w-5xl",
      children: [
        R.jsxs(Se.div, {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-100px" },
          transition: { duration: 0.8 },
          className: "text-center mb-16",
          children: [
            R.jsxs("p", {
              className:
                "text-xs font-mono tracking-[0.4em] text-orange-400 uppercase mb-4 flex items-center justify-center gap-3",
              children: [
                R.jsx("span", {
                  className: "w-8 h-px bg-orange-400 inline-block",
                }),
                "Getting Started",
                R.jsx("span", {
                  className: "w-8 h-px bg-orange-400 inline-block",
                }),
              ],
            }),
            R.jsx("h2", {
              className:
                "text-4xl md:text-6xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FFD700] to-orange-400",
              children: "How to Buy",
            }),
            R.jsx("p", {
              className: "mt-4 text-muted-foreground text-lg max-w-xl mx-auto",
              children:
                "Four simple steps to join the Asteroid Floki community on Ethereum.",
            }),
          ],
        }),
        R.jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-2 gap-6",
          children: h3.map((e, i) =>
            R.jsxs(
              Se.div,
              {
                initial: { opacity: 0, y: 40 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, margin: "-50px" },
                transition: { duration: 0.6, delay: i * 0.12 },
                className:
                  "gold-border-card group relative p-8 rounded-2xl bg-card/40 backdrop-blur-md border shadow-xl overflow-hidden",
                "data-testid": `card-step-${i + 1}`,
                children: [
                  R.jsx("div", {
                    className:
                      "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-[#FFD700]/5 via-transparent to-orange-500/5 pointer-events-none",
                  }),
                  R.jsxs("div", {
                    className: "flex items-start gap-5",
                    children: [
                      R.jsx("div", {
                        className:
                          "flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:border-[#FFD700]/40 group-hover:text-[#FFD700] transition-all duration-300",
                        children: e.icon,
                      }),
                      R.jsxs("div", {
                        className: "flex-1 min-w-0",
                        children: [
                          R.jsxs("div", {
                            className: "flex items-center gap-3 mb-3",
                            children: [
                              R.jsx("span", {
                                className:
                                  "text-[10px] font-mono tracking-[0.3em] text-primary/50 group-hover:text-[#FFD700]/60 transition-colors duration-300",
                                children: e.number,
                              }),
                              R.jsx("h3", {
                                className:
                                  "text-lg md:text-xl font-bold font-serif text-white",
                                children: e.title,
                              }),
                            ],
                          }),
                          R.jsx("p", {
                            className:
                              "text-sm md:text-base text-muted-foreground leading-relaxed",
                            children: e.description,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              i
            )
          ),
        }),
        R.jsx(Se.div, {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0 },
          transition: { duration: 0.7, delay: 0.5 },
          className: "mt-12 text-center",
          children: R.jsx("p", {
            className:
              "text-sm text-muted-foreground/60 font-mono max-w-lg mx-auto",
            children:
              "Always do your own research. Crypto investments carry risk. Never invest more than you can afford to lose.",
          }),
        }),
      ],
    }),
  });
}
var G1 = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  u0 = de.createContext && de.createContext(G1),
  p3 = ["attr", "size", "title"];
function y3(e, i) {
  if (e == null) return {};
  var s,
    o,
    u = g3(e, i);
  if (Object.getOwnPropertySymbols) {
    var f = Object.getOwnPropertySymbols(e);
    for (o = 0; o < f.length; o++)
      (s = f[o]),
        i.indexOf(s) === -1 &&
          {}.propertyIsEnumerable.call(e, s) &&
          (u[s] = e[s]);
  }
  return u;
}
function g3(e, i) {
  if (e == null) return {};
  var s = {};
  for (var o in e)
    if ({}.hasOwnProperty.call(e, o)) {
      if (i.indexOf(o) !== -1) continue;
      s[o] = e[o];
    }
  return s;
}
function hl() {
  return (
    (hl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var i = 1; i < arguments.length; i++) {
            var s = arguments[i];
            for (var o in s) ({}.hasOwnProperty.call(s, o) && (e[o] = s[o]));
          }
          return e;
        }),
    hl.apply(null, arguments)
  );
}
function c0(e, i) {
  var s = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    i &&
      (o = o.filter(function (u) {
        return Object.getOwnPropertyDescriptor(e, u).enumerable;
      })),
      s.push.apply(s, o);
  }
  return s;
}
function ml(e) {
  for (var i = 1; i < arguments.length; i++) {
    var s = arguments[i] != null ? arguments[i] : {};
    i % 2
      ? c0(Object(s), !0).forEach(function (o) {
          v3(e, o, s[o]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(s))
      : c0(Object(s)).forEach(function (o) {
          Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(s, o));
        });
  }
  return e;
}
function v3(e, i, s) {
  return (
    (i = b3(i)) in e
      ? Object.defineProperty(e, i, {
          value: s,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[i] = s),
    e
  );
}
function b3(e) {
  var i = x3(e, "string");
  return typeof i == "symbol" ? i : i + "";
}
function x3(e, i) {
  if (typeof e != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var o = s.call(e, i);
    if (typeof o != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (i === "string" ? String : Number)(e);
}
function Y1(e) {
  return (
    e &&
    e.map((i, s) =>
      de.createElement(i.tag, ml({ key: s }, i.attr), Y1(i.child))
    )
  );
}
function F1(e) {
  return (i) =>
    de.createElement(S3, hl({ attr: ml({}, e.attr) }, i), Y1(e.child));
}
function S3(e) {
  var i = (s) => {
    var { attr: o, size: u, title: f } = e,
      d = y3(e, p3),
      h = u || s.size || "1em",
      m;
    return (
      s.className && (m = s.className),
      e.className && (m = (m ? m + " " : "") + e.className),
      de.createElement(
        "svg",
        hl(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          s.attr,
          o,
          d,
          {
            className: m,
            style: ml(ml({ color: e.color || s.color }, s.style), e.style),
            height: h,
            width: h,
            xmlns: "http://www.w3.org/2000/svg",
          }
        ),
        f && de.createElement("title", null, f),
        e.children
      )
    );
  };
  return u0 !== void 0
    ? de.createElement(u0.Consumer, null, (s) => i(s))
    : i(G1);
}
function w3(e) {
  return F1({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
        },
        child: [],
      },
    ],
  })(e);
}
function T3(e) {
  return F1({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
        },
        child: [],
      },
    ],
  })(e);
}
const E3 = [
  {
    name: "Telegram",
    label: "Join Community",
    icon: T3,
    link: "https://t.me/Asteroidflokieth",
    color: "#0088cc",
    description: "Chat with the crew",
    testId: "button-telegram",
  },
  {
    name: "X",
    label: "Follow Us",
    icon: w3,
    link: "https://x.com/AsteroidFloki",
    color: "#ffffff",
    description: "Latest updates",
    testId: "button-x",
  },
  {
    name: "Dextools",
    label: "View Chart",
    icon: AA,
    link: "https://www.dextools.io/app/ether/pair-explorer/0xe5f4f757f2b75005ca0fc5fa3bdc43aa8cfcca4f",
    color: "#00e676",
    description: "Track price & volume",
    testId: "button-dextools",
  },
  {
    name: "DexScreener",
    label: "Screen Token",
    icon: _A,
    link: "https://dexscreener.com/ethereum/0xe5f4f757f2b75005ca0fc5fa3bdc43aa8cfcca4f",
    color: "#00F5FF",
    description: "Full token analytics",
    testId: "button-dexscreener",
  },
];
function A3() {
  return R.jsx("section", {
    className: "relative z-10 py-24 px-4",
    "data-testid": "section-socials",
    children: R.jsxs("div", {
      className: "container mx-auto max-w-5xl",
      children: [
        R.jsxs(Se.div, {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-100px" },
          transition: { duration: 0.8 },
          className: "text-center mb-16",
          children: [
            R.jsxs("p", {
              className:
                "text-xs font-mono tracking-[0.4em] text-[#00F5FF] uppercase mb-4 flex items-center justify-center gap-3",
              children: [
                R.jsx("span", {
                  className: "w-8 h-px bg-[#00F5FF] inline-block",
                }),
                "Connect",
                R.jsx("span", {
                  className: "w-8 h-px bg-[#00F5FF] inline-block",
                }),
              ],
            }),
            R.jsx("h2", {
              className:
                "text-4xl md:text-6xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-[#00F5FF] to-[#9B30FF]",
              children: "Join the Mission",
            }),
            R.jsx("p", {
              className: "mt-4 text-muted-foreground text-lg max-w-xl mx-auto",
              children:
                "Follow Asteroid Floki across the galaxy. Stay connected with the community.",
            }),
          ],
        }),
        R.jsx("div", {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
          children: E3.map((e, i) =>
            R.jsxs(
              Se.a,
              {
                href: e.link,
                target: "_blank",
                rel: "noopener noreferrer",
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { duration: 0.5, delay: i * 0.1 },
                whileHover: { y: -6 },
                className:
                  "gold-border-card group relative flex flex-col items-center gap-4 p-8 rounded-2xl bg-card/40 backdrop-blur-md border shadow-xl text-center cursor-pointer no-underline",
                "data-testid": e.testId,
                children: [
                  R.jsx("div", {
                    className:
                      "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-b from-[#FFD700]/5 to-transparent rounded-2xl pointer-events-none",
                  }),
                  R.jsx("div", {
                    className:
                      "w-16 h-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 transition-all duration-300 group-hover:border-[#FFD700]/40 group-hover:scale-110",
                    style: { boxShadow: `0 0 0 0 ${e.color}00` },
                    children: R.jsx(e.icon, {
                      className: "w-7 h-7 transition-all duration-300",
                      style: { color: e.color },
                    }),
                  }),
                  R.jsxs("div", {
                    className: "relative z-10",
                    children: [
                      R.jsx("div", {
                        className:
                          "text-lg font-bold font-serif text-white mb-1 group-hover:text-[#FFD700] transition-colors duration-300",
                        children: e.name,
                      }),
                      R.jsx("div", {
                        className:
                          "text-xs font-mono tracking-wider text-muted-foreground/70 uppercase mb-2",
                        children: e.description,
                      }),
                      R.jsxs("div", {
                        className:
                          "inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest px-4 py-2 rounded-full border transition-all duration-300",
                        style: {
                          borderColor: `${e.color}40`,
                          color: e.color,
                          background: `${e.color}0f`,
                        },
                        children: [
                          e.label,
                          R.jsxs("svg", {
                            width: "10",
                            height: "10",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              R.jsx("path", { d: "M5 12h14" }),
                              R.jsx("path", { d: "m12 5 7 7-7 7" }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              e.name
            )
          ),
        }),
      ],
    }),
  });
}
function R3() {
  return R.jsxs("footer", {
    className: "relative z-10",
    children: [
      R.jsx(Se.div, {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0 },
        transition: { duration: 0.8 },
        className: "w-full",
        children: R.jsx("img", {
          src: "/footer-banner.jpeg",
          alt: "First Floki in Space",
          className: "w-full object-cover",
          style: { maxHeight: "260px", objectPosition: "center" },
        }),
      }),
      R.jsx("div", {
        className:
          "border-t border-white/10 bg-background/90 backdrop-blur-lg py-10 px-4",
        children: R.jsxs("div", {
          className: "container mx-auto flex flex-col items-center gap-6",
          children: [
            R.jsx("div", {
              className:
                "w-14 h-14 rounded-full overflow-hidden border border-white/20 opacity-60 grayscale",
              children: R.jsx("img", {
                src: "/header-icon.png",
                alt: "Asteroid Floki",
                className: "w-full h-full object-cover",
              }),
            }),
            R.jsx("p", {
              className:
                "text-sm md:text-base text-muted-foreground/60 italic font-serif text-center max-w-2xl",
              children: `"Liv's legacy lives on not only in space but in the hearts of everyone who hears her story: one small drawing, one big dream, and one very special Shiba Inu that connected a girl on Earth with the cosmos." ❤️🚀`,
            }),
            R.jsx("div", {
              className:
                "text-xs font-mono text-muted-foreground/40 text-center",
              children:
                "© 2026 ASTEROID FLOKI — IN LOVING MEMORY OF LIV PERROTTO",
            }),
          ],
        }),
      }),
    ],
  });
}
function C3() {
  return R.jsxs("div", {
    className:
      "relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground",
    children: [
      R.jsx(pC, {}),
      R.jsx(o3, {}),
      R.jsxs("main", {
        children: [
          R.jsx(c3, {}),
          R.jsx(f3, {}),
          R.jsx(d3, {}),
          R.jsx(m3, {}),
          R.jsx(A3, {}),
        ],
      }),
      R.jsx(R3, {}),
    ],
  });
}
const M3 = new gE();
function O3() {
  return R.jsxs(YT, {
    children: [
      R.jsx(dg, { path: "/", component: C3 }),
      R.jsx(dg, { component: mC }),
    ],
  });
}
function D3() {
  return R.jsx(bE, {
    client: M3,
    children: R.jsxs(lC, {
      children: [
        R.jsx(w0, { base: "/".replace(/\/$/, ""), children: R.jsx(O3, {}) }),
        R.jsx(M2, {}),
      ],
    }),
  });
}
TT.createRoot(document.getElementById("root")).render(R.jsx(D3, {}));
