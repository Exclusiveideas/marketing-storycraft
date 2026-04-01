import AnthropicBedrock from "@anthropic-ai/bedrock-sdk";

export const anthropic = new AnthropicBedrock({
  awsRegion: process.env.AWS_REGION || "us-east-1",
});
