   /* BEGINNER TIP BOXES - Stand out more! */
        .beginner-tip {
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(59, 130, 246, 0.2));
            border: 2px solid var(--success);
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
        }

        .beginner-tip-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 15px;
        }

        .beginner-tip-icon {
            font-size: 32px;
        }

        .beginner-tip-title {
            font-size: 20px;
            font-weight: 700;
            color: var(--success);
            margin: 0;
        }

        /* TRY IT YOURSELF BOXES */
        .try-it-box {
            background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(239, 68, 68, 0.15));
            border: 3px dashed var(--warning);
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
        }

        .try-it-box h4 {
            color: var(--warning);
            font-size: 22px;
            margin: 0 0 15px 0;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        /* SOLUTION BUTTON - Bigger and clearer */
        .solution-button {
            background: linear-gradient(135deg, var(--success), #059669);
            border: none;
            padding: 15px 30px;
            border-radius: 10px;
            cursor: pointer;
            color: white;
            font-size: 16px;
            font-weight: 700;
            transition: all 0.3s;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-top: 20px;
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        .solution-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(16, 185, 129, 0.5);
        }

        .solution-button.active {
            background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        /* SOLUTION CONTENT - Larger and clearer */
        .solution-content {
            display: none;
            background: var(--bg-dark);
            padding: 25px;
            border-radius: 12px;
            margin-top: 20px;
            border: 2px solid var(--success);
            animation: slideDown 0.4s ease;
        }

        .solution-content.show {
            display: block;
        }

        .solution-content h5 {
            color: var(--success);
            font-size: 20px;
            margin: 0 0 15px 0;
        }

        .solution-content pre {
            background: #000;
            padding: 20px;
            border-radius: 8px;
            font-size: 15px;
            line-height: 1.8;
            overflow-x: auto;
        }
