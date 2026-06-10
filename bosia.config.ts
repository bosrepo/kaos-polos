import { defineConfig } from "bosia";
import { inspector } from "bosia/plugins/inspector";

export default defineConfig({
	plugins: [
		inspector({
			aiEndpoint: "http://lvh.me:9000/api/inspect/e98e13f5-354b-4397-8863-6a5fdda86b2f?t=ad6ddb17-e8ca-4d85-8d96-5097b4ed1ef5",
		}),
	],
});
