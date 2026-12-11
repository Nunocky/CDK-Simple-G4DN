# CDK-Simple-G4DN

GPU インスタンス（g4dn.xlarge）を 1 台だけ立てる CDK スタックです。アプリは何も入れていないので、ログインして自由に作業できます。

- AMI: Deep Learning Base AMI with Single CUDA (Amazon Linux 2023)（NVIDIA ドライバ / CUDA 入り）
- ルートボリューム: 64 GB gp3（暗号化）
- VPC: パブリックサブネット 1 つ、NAT なし
- セキュリティグループ: インバウンドなし、アウトバウンドは 80 / 443 のみ

## デプロイ / 削除

```bash
npm install
npx cdk deploy SimpleG4dn
npx cdk destroy SimpleG4dn   # 使わないときは削除（g4dn は起動中ずっと課金されます）
```

## ログイン（SSM Session Manager）

インバウンドはすべて閉じているので、キーペアも 22 番ポートも使わず SSM 経由で接続します。

前提: AWS CLI と Session Manager プラグイン（Mac: `brew install --cask session-manager-plugin`）

```bash
scripts/ssm.sh              # シェルに接続
```

ログイン後は `ssm-user` なので、必要なら `sudo su - ec2-user`。`nvidia-smi` で GPU を確認できます。

## ポートフォワーディング

インスタンス上で立てたサーバーにローカルからアクセスするとき:

```bash
scripts/ssm.sh port 8000          # localhost:8000 → インスタンスの 8000
scripts/ssm.sh port 8000 18000    # ローカル側のポートを変える場合
```
