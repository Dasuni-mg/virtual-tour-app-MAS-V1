const VALID_USERS = {
  admin: {
    username: "admin",
    password: "Password123!",
    name: "MAS Admin",
    email: "admin@mas.com",
    id: "admin-1",
    group: "MasterAdmin",
    typename: "MasterAdmin",
  },
  visitor: {
    username: "visitor",
    password: "Visitor123!",
    name: "MAS Visitor",
    email: "visitor@mas.com",
    id: "visitor-1",
    group: "Visitor",
    typename: "Visitor",
  },
};
const COOKIE_NAME = "INSIGHT_USER";

function parseCookie(cookie = "") {
  return cookie.split(";").reduce((acc, part) => {
    const [key, value] = part.split("=").map((s) => s.trim());
    if (!key) return acc;
    acc[key] = decodeURIComponent(value || "");
    return acc;
  }, {});
}

function getUsernameFromCookie(cookie, req) {
  if (req && req.headers && req.headers.cookie) {
    const parsed = parseCookie(req.headers.cookie);
    return parsed[COOKIE_NAME];
  }
  if (typeof document !== "undefined") {
    const parsed = parseCookie(document.cookie);
    return parsed[COOKIE_NAME];
  }
  return undefined;
}

function getUserFromCookie(cookie, req) {
  const username = getUsernameFromCookie(cookie, req);
  return username && VALID_USERS[username] ? VALID_USERS[username] : null;
}

function setAuthCookie(username) {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(username)};path=/;max-age=86400;sameSite=Lax`;
}

function clearAuthCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=;path=/;max-age=0;sameSite=Lax`;
}

function createAuthError(message = "The user is not authenticated") {
  const error = new Error(message);
  error.name = "NotAuthorizedException";
  return error;
}

function stubGraphql(query, variables, user) {
  const queryString = String(query || "");
  const match = queryString.match(/(?:query|mutation)\s+([A-Za-z0-9_]+)/);
  const operationName = match?.[1] || "";

  const userResponse = {
    __typename: user?.typename || "Visitor",
    id: user?.id || "visitor-1",
    name: user?.name || "MAS Visitor",
    tours: {
      item: [
        {
          tour: {
            id: "tour-1",
            name: "MAS Tours Facility",
            thumbnail: "/c3.jpg",
            coordinates: [6.8731, 79.8918],
            url: "https://www.masholdings.com",
            cluster: { id: "cluster-1", name: "MAS Cluster" },
          },
        },
      ],
    },
    meetings: {
      item: [
        {
          id: "meeting-1",
          title: "Virtual Tour Briefing",
          date: new Date().toISOString().split("T")[0],
          tour: {
            url: "https://www.masholdings.com",
            id: "tour-1",
            name: "MAS Tours Facility",
            thumbnail: "/c3.jpg",
          },
        },
      ],
    },
  };

  switch (operationName) {
    case "GetCurrentUser":
      return { data: { getCurrentUser: userResponse } };
    case "GetUser":
      return {
        data: {
          getUser: {
            id: userResponse.id,
            name: userResponse.name,
            email: userResponse.email,
            country: "Sri Lanka",
            company: { name: "MAS", external: false },
            enabled: true,
            createdAt: "2024-01-01",
            signedInAt: "2024-06-01",
            tours: userResponse.tours,
          },
        },
      };
    case "GetAllUsers":
      return {
        data: {
          getAllUsers: {
            item: [
              {
                id: "admin-1",
                name: "MAS Admin",
                email: "admin@mas.com",
                country: "Sri Lanka",
                company: { name: "MAS", external: false },
                enabled: true,
                createdAt: "2024-01-01",
                signedInAt: "2024-06-01",
              },
              {
                id: "visitor-1",
                name: "MAS Visitor",
                email: "visitor@mas.com",
                country: "Sri Lanka",
                company: { name: "MAS", external: false },
                enabled: true,
                createdAt: "2024-01-15",
                signedInAt: "2024-06-05",
              },
            ],
            nextToken: null,
          },
        },
      };
    case "GetAllTours":
      return {
        data: {
          getAllTours: [
            { id: "tour-1", name: "MAS Tours Facility" },
            { id: "tour-2", name: "MAS Apparel Tour" },
          ],
        },
      };
    case "GetLatestRecord":
      return {
        data: {
          getLatestRecord: {
            totalSignIn: 42,
            totalTourAccess: 18,
            mostTourAccess: [
              { id: "tour-1", name: "MAS Tours Facility", count: 12 },
            ],
            rankedSignIn: [
              { name: "MAS Admin", count: 28 },
              { name: "MAS Visitor", count: 14 },
            ],
            rankedTourAccess: [
              { id: "tour-1", name: "MAS Tours Facility", count: 10 },
              { id: "tour-2", name: "MAS Apparel Tour", count: 8 },
            ],
          },
        },
      };
    case "GetUserReport":
      return {
        data: {
          getUserReport: {
            users: [
              { username: "admin", loginCount: 12 },
              { username: "visitor", loginCount: 8 },
            ],
            total: 20,
          },
        },
      };
    case "GetTourReport":
      return {
        data: {
          getTourReport: {
            tours: [
              { tourId: "tour-1", tourName: "MAS Tours Facility", visitCount: 10 },
              { tourId: "tour-2", tourName: "MAS Apparel Tour", visitCount: 8 },
            ],
            total: 18,
          },
        },
      };
    case "GetSingleTourReport":
      return {
        data: {
          getSingleTourReport: {
            tourId: variables?.tourId || "tour-1",
            tourName: "MAS Tours Facility",
            total: 10,
            tours: [
              { accessedDate: "2024-06-01", username: "admin" },
              { accessedDate: "2024-06-02", username: "visitor" },
            ],
          },
        },
      };
    case "GetActivityLog":
      return {
        data: {
          getActivityLog: {
            item: [
              {
                recordType: "Login",
                recordedAt: new Date().toISOString(),
                userName: userResponse.name,
                extra: JSON.stringify({ action: "Logged in" }),
              },
            ],
            nextToken: null,
          },
        },
      };
    default:
      return { data: {} };
  }
}

function createAuth(req) {
  const user = getUserFromCookie(null, req);
  return {
    configure: async () => {},
    signIn: async (username, password) => {
      const valid = VALID_USERS[username];
      if (!valid || valid.password !== password) {
        const err = new Error("Incorrect username or password.");
        err.name = "NotAuthorizedException";
        throw err;
      }
      if (typeof document !== "undefined") {
        setAuthCookie(username);
      }
      return {
        ...valid,
      };
    },
    signOut: async () => {
      clearAuthCookie();
      return;
    },
    currentAuthenticatedUser: async () => {
      if (!user) throw createAuthError();
      return {
        username: user.username,
        attributes: { email: user.email },
      };
    },
    forgotPassword: async (username) => {
      if (!VALID_USERS[username]) throw new Error("User does not exist.");
      return true;
    },
    forgotPasswordSubmit: async () => true,
    completeNewPassword: async (currentUser, password) => {
      return {
        ...currentUser,
        password,
      };
    },
  };
}

const Auth = {
  configure: () => {},
  signIn: async (username, password) => {
    const valid = VALID_USERS[username];
    if (!valid || valid.password !== password) {
      const err = new Error("Incorrect username or password.");
      err.name = "NotAuthorizedException";
      throw err;
    }
    setAuthCookie(username);
    return { ...valid };
  },
  signOut: async () => {
    clearAuthCookie();
    return;
  },
  currentAuthenticatedUser: async () => {
    const user = getUserFromCookie(null, null);
    if (!user) throw createAuthError();
    return { username: user.username, attributes: { email: user.email } };
  },
  forgotPassword: async (username) => {
    if (!VALID_USERS[username]) throw new Error("User does not exist.");
    return true;
  },
  forgotPasswordSubmit: async () => true,
  completeNewPassword: async (currentUser, password) => ({
    ...currentUser,
    password,
  }),
};

const API = {
  graphql: async ({ query, variables }) => {
    const user = getUserFromCookie(null, null);
    return stubGraphql(query, variables, user);
  },
};

function withSSRContext({ req } = {}) {
  const user = getUserFromCookie(null, req);
  return {
    Auth: {
      currentAuthenticatedUser: async () => {
        if (!user) throw createAuthError();
        return { username: user.username, attributes: { email: user.email } };
      },
      signOut: async () => null,
      forgotPassword: async (username) => {
        if (!VALID_USERS[username]) throw new Error("User does not exist.");
        return true;
      },
      forgotPasswordSubmit: async () => true,
      completeNewPassword: async (currentUser, password) => ({
        ...currentUser,
        password,
      }),
    },
    API: {
      graphql: async ({ query, variables }) => stubGraphql(query, variables, user),
    },
  };
}

module.exports = {
  Amplify: { configure: () => {} },
  Auth,
  API,
  withSSRContext,
};
