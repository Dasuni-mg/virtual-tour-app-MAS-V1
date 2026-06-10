import { withSSRContext } from "../lib/localAmplify";
import VTGuide from "../components/VTGuide";
import { getCurrentUser } from "../graphql/queries";

export async function getServerSideProps({ req, params }) {
  try {
    const SSR = withSSRContext({ req });
    const user = await SSR.Auth.currentAuthenticatedUser();
    const response = await SSR.API.graphql({
      query: getCurrentUser,
    });

    return {
      props: {
        username: user.username,
        admin: response.data.getCurrentUser.__typename !== "Visitor",
        name: response.data.getCurrentUser.name,
      },
    };
  } catch (e) {
    if (
      e?.message === "The user is not authenticated" ||
      e?.name === "NotAuthorizedException"
    )
      return {
        redirect: { destination: "/login", permanent: false },
      };
    throw e;
  }
}

export default function guide() {
  return <VTGuide />;
}
