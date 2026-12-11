import * as cdk from 'aws-cdk-lib/core';
import { Match, Template } from 'aws-cdk-lib/assertions';
import { CdkSimpleG4DnStack } from '../lib/cdk-simple-g4_dn-stack';

test('one g4dn instance, no ingress, SSM only', () => {
  const app = new cdk.App();
  const stack = new CdkSimpleG4DnStack(app, 'TestStack', { env: { account: '123456789012', region: 'us-east-1' } });
  const t = Template.fromStack(stack);

  t.resourceCountIs('AWS::EC2::Instance', 1);
  t.hasResourceProperties('AWS::EC2::Instance', {
    InstanceType: 'g4dn.xlarge',
    KeyName: Match.absent(),
    UserData: { 'Fn::Base64': '#!/bin/bash' }, // empty: no app installed
    BlockDeviceMappings: [{ DeviceName: '/dev/xvda', Ebs: { VolumeSize: 64, VolumeType: 'gp3' } }],
  });
  t.hasResourceProperties('AWS::EC2::SecurityGroup', { SecurityGroupIngress: Match.absent() });
  t.resourceCountIs('AWS::EC2::NatGateway', 0);
  t.hasResourceProperties('AWS::IAM::Role', {
    ManagedPolicyArns: [{ 'Fn::Join': ['', ['arn:', { Ref: 'AWS::Partition' }, ':iam::aws:policy/AmazonSSMManagedInstanceCore']] }],
  });
});
