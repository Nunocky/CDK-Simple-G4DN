#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { CdkSimpleG4DnStack } from '../lib/cdk-simple-g4_dn-stack';

const app = new cdk.App();
// env from the CLI profile so MachineImage.lookup works.
new CdkSimpleG4DnStack(app, 'SimpleG4dn', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});
