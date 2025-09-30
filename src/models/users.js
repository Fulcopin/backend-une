const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('users', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "users_email_key9"
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'users',
    schema: 'public',
    timestamps: true,
    indexes: [
      {
        name: "users_email_key",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key1",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key10",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key11",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key12",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key13",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key14",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key15",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key16",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key17",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key18",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key19",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key2",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key20",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key21",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key22",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key23",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key24",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key25",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key26",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key27",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key28",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key29",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key3",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key30",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key31",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key32",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key33",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key34",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key35",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key36",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key37",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key38",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key39",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key4",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key40",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key41",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key42",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key43",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key44",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key45",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key46",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key47",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key48",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key49",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key5",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key50",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key51",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key52",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key53",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key54",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key55",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key56",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key57",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key58",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key59",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key6",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key60",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key61",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key62",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key63",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key7",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key8",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_email_key9",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
